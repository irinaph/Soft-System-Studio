# Build face+hair pieces: new hairstyle from the hair sheet, expression skin from the existing faces.
import sys, json
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

SHEET, FACES, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
FW, FH = 560, 768                      # the box Me draws a face into
PAD = dict(l=240, r=240, t=170, b=560)  # extra room for buns, ponytails and braids
CW, CH = FW + PAD['l'] + PAD['r'], FH + PAD['t'] + PAD['b']

sheet = Image.open(SHEET).convert('RGB')
TILES = {'braids': (0, 0), 'bun': (0, 1), 'ponytail': (0, 2), 'down': (1, 0)}
XS = [(4, 396), (404, 796), (804, 1196)]; YS = [(4, 443), (452, 892)]

def key_tile(rgb):
    a = np.asarray(rgb).astype(int); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    green = (g > 120) & (g > r + 40) & (g > b + 40)
    lab, _ = ndimage.label(green)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    alpha = (~bg).astype(np.uint8) * 255
    out = a.copy()
    edge = ndimage.binary_dilation(bg, iterations=2) & ~bg   # despill
    out[..., 1] = np.where(edge, np.minimum(g, np.maximum(r, b)), g)
    return np.dstack([out, alpha]).astype(np.uint8)

def skin_mask(rgba):
    a = rgba.astype(int); r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    white = (r > 225) & (g > 225) & (b > 225)
    skin = (al > 200) & ~white & (lum > 120) & (r > b + 15)
    lab, n = ndimage.label(skin)
    if n == 0: return skin
    sizes = ndimage.sum(skin, lab, range(1, n + 1))
    m = lab == (1 + int(np.argmax(sizes)))
    m = ndimage.binary_closing(m, iterations=6)
    return ndimage.binary_fill_holes(m)

from scipy.spatial import ConvexHull
from PIL import ImageDraw
def hull(m):
    ys, xs = np.where(m); pts = np.c_[xs, ys]
    h = ConvexHull(pts); H, W = m.shape
    im = Image.new('L', (W, H)); ImageDraw.Draw(im).polygon([tuple(p) for p in pts[h.vertices]], fill=255)
    return np.asarray(im) > 0

def face_mask(rgba):
    sk = skin_mask(rgba); hl = hull(sk)
    a = rgba.astype(int); lum = 0.3 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]
    dark = hl & ~sk & (lum < 110)
    lab, n = ndimage.label(dark)
    ring = ndimage.binary_dilation(~hl, iterations=3)
    touch = set(np.unique(lab[ring & (lab > 0)]))
    hairish = np.isin(lab, list(touch))
    return hl & ~ndimage.binary_dilation(hairish, iterations=3), sk, hl

def eyes(rgba):
    sk = skin_mask(rgba); hl = hull(sk)
    x0, y0, x1, y1 = bbox(hl)
    holes = hl & ~sk
    holes &= ~ndimage.binary_dilation(~hl, iterations=6)
    band = np.zeros_like(holes); band[int(y0 + 0.25 * (y1 - y0)):int(y0 + 0.62 * (y1 - y0))] = True
    holes &= band
    cx = (x0 + x1) / 2
    out = []
    for side in (holes & (np.arange(holes.shape[1]) < cx), holes & (np.arange(holes.shape[1]) >= cx)):
        lab, n = ndimage.label(side)
        sizes = ndimage.sum(side, lab, range(1, n + 1))
        best = 1 + int(np.argmax(sizes))
        yy, xx = np.where(lab == best)
        out.append((xx.mean(), yy.max()))   # lowest point of brow+eye blob ~ lower lid
    return out

def outer_white(rgba, grow=2):
    # white sticker-edge pixels: whitish, and connected to the transparent outside (not teeth or highlights)
    a = rgba[..., :3].astype(int)
    wh = (a.min(-1) > 170) & ((a.max(-1) - a.min(-1)) < 40) & (rgba[..., 3] > 0)
    outside = rgba[..., 3] < 40
    lab, n = ndimage.label(wh | outside)
    keep = set(np.unique(lab[outside])) - {0}
    ring = np.isin(lab, list(keep)) & ~outside
    return ndimage.binary_dilation(ring, iterations=grow) & ~outside

def bbox(m):
    ys, xs = np.where(m); return xs.min(), ys.min(), xs.max(), ys.max()

faces = {}
for name in ['neutral', 'smile', 'sideeye', 'surprised', 'hmm', 'wink']:
    src = np.asarray(Image.open(f'{FACES}/face_{name}.png').convert('RGBA')).copy()
    # eye whites and catchlights must be opaque: close any transparent hole inside the face
    inside = ndimage.binary_fill_holes(src[..., 3] > 200)
    holes = inside & (src[..., 3] < 255)
    print(name, 'holes', int(holes.sum()), 'of which black', int((holes & (src[..., :3].max(-1) < 5)).sum()))
    src[inside, 3] = 255
    Image.fromarray(src).save(f'{OUT}/face_{name}.png')
    faces[name] = np.asarray(Image.fromarray(src).resize((FW, FH), Image.LANCZOS))
# pupil centres, read off a grid: neutral face in its 560×768 box, tiles in tile pixels
EYES = {'neutral': ((172, 393), (393, 395)), 'braids': ((134, 170), (220, 170)), 'bun': ((150, 251), (242.5, 250)),
        'ponytail': ((150, 222.5), (242.5, 222.5)), 'down': ((137.5, 166), (223.5, 166))}
(rlx, rly), (rrx, rry) = EYES['neutral']
print('ref eyes', rlx, rly, rrx, rry)

def eye_zone(name):
    # Brows and eyes always come from the expression. Read off a grid in the 560×768 box, just inside the old hairline;
    # the surprised brows sit higher.
    dy = -25 if name == 'surprised' else 0
    pts = [(160, 205), (132, 255), (106, 287), (86, 335), (74, 385), (66, 450), (504, 450), (500, 390), (492, 340), (474, 290), (440, 250), (405, 205)]
    im = Image.new('L', (FW, FH)); ImageDraw.Draw(im).polygon([(x, y + (dy if y < 450 else 0)) for x, y in pts], fill=255)
    return np.asarray(im) > 0

def outline(rgba, px=7):
    al = Image.fromarray(rgba[..., 3])
    grown = np.asarray(al.filter(ImageFilter.MaxFilter(px * 2 + 1)))
    base = np.zeros_like(rgba); base[..., :3] = 255; base[..., 3] = grown
    im = Image.fromarray(base); im.alpha_composite(Image.fromarray(rgba)); return np.asarray(im)

meta = {}
for style, (row, col) in TILES.items():
    t = key_tile(sheet.crop((XS[col][0], YS[row][0], XS[col][1], YS[row][1])))
    if style == 'down':
        # the hair runs off the tile's bottom edge: round each side's ends instead of a straight cut
        H, W = t.shape[:2]
        mid = int(((EYES[style][0][0] + EYES[style][1][0]) / 2))
        bottom = t[H - 25:, :, 3] > 0
        for lo, hi in ((0, mid), (mid, W)):
            cols = np.where(bottom[:, lo:hi].any(0))[0] + lo
            if len(cols) == 0: continue
            a, b = cols.min(), cols.max()
            for x in range(a, b + 1):
                u = (x - a) / max(1, b - a)
                cut = H - 70 + 60 * np.sin(np.pi * u) ** 0.7 + 6 * np.sin(u * 19)
                t[int(cut):, x, 3] = 0
    (tlx, tly), (trx, try_) = EYES[style]
    print(style, 'eyes', tlx, tly, trx, try_)
    k = (rrx - rlx) / (trx - tlx)
    # erase the tile's own lower face (below the eyes) so its chin never shows under ours
    tf, tsk, thl = face_mask(t)
    low = np.zeros_like(thl); low[int((tly + try_) / 2):] = True
    t = t.copy(); t[thl & low, 3] = 0
    big = Image.fromarray(t).resize((round(t.shape[1] * k), round(t.shape[0] * k)), Image.LANCZOS)
    ox = PAD['l'] + (rlx + rrx) / 2 - k * (tlx + trx) / 2
    oy = PAD['t'] + (rly + rry) / 2 - k * (tly + try_) / 2
    canvas = Image.new('RGBA', (CW, CH)); canvas.alpha_composite(big, (round(ox), round(oy)))
    hair = np.asarray(canvas)
    for name, f in faces.items():
        m, _, _ = face_mask(f)
        m &= (f[..., 3] > 200) & ~outer_white(f, 4)
        m = ndimage.binary_erosion(m, iterations=3)
        m = ndimage.binary_opening(m, iterations=4) | eye_zone(name)
        above = 270 if name == 'surprised' else 295
        m[:above] &= eye_zone(name)[:above]                # above the brows stay clear of the old hair at the temples
        soft = ndimage.gaussian_filter(m.astype(float), 2.5)
        soft = np.clip(soft * 1.6 - 0.3, 0, 1)            # keep the core solid, feather the edge
        # fade our forehead into the new hairstyle's forehead so no hairline seam shows
        yy = np.arange(FH)[:, None]
        f1 = 252 if name == 'surprised' else 282            # fully ours from just above the brows
        soft = soft * np.clip((yy - (f1 - 70)) / 70, 0, 1)
        layer = f.copy(); layer[..., 3] = (soft * 255).astype(np.uint8)
        im = Image.fromarray(hair.copy())
        # the white tile edge would show where the expression's chin sits lower: remove the old outline
        base = np.asarray(im).copy()
        base[outer_white(base, 2), 3] = 0
        im = Image.fromarray(base)
        sub = Image.new('RGBA', (CW, CH)); sub.alpha_composite(Image.fromarray(layer), (PAD['l'], PAD['t']))
        im.alpha_composite(sub)
        res = np.asarray(im).copy()
        solid = res[..., 3] > 40
        lab, n = ndimage.label(solid)
        sizes = ndimage.sum(solid, lab, range(1, n + 1))
        solid = np.isin(lab, [i + 1 for i, z in enumerate(sizes) if z > 400])   # drop specks
        filled = ndimage.binary_fill_holes(solid)
        lab, n = ndimage.label(filled & ~solid)
        sizes = ndimage.sum(lab > 0, lab, range(1, n + 1))
        tiny = np.isin(lab, [i + 1 for i, z in enumerate(sizes) if z < 400])
        # slivers between face and hair take the nearest colour (never black); real gaps stay open
        idx = ndimage.distance_transform_edt(~solid, return_distances=False, return_indices=True)
        res[tiny, :3] = res[idx[0][tiny], idx[1][tiny], :3]
        solid |= tiny
        res[..., 3] = np.where(solid, 255, 0)  # clean silhouette, then a fresh sticker edge
        res = outline(res)
        Image.fromarray(res).save(f'{OUT}/face_{name}_{style}.png')
    meta[style] = 'ok'
json.dump({'pad': PAD, 'box': [FW, FH], 'canvas': [CW, CH]}, open(f'{OUT}/hair_meta.json', 'w'))
print(meta, CW, CH)
