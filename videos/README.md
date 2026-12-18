# SSS videos (Remotion)

Vertical 1080×1920 reels in the "SSS · дневник" kit, built with the `scrapbook-explainer` skill.

- `src/kit.tsx`: palette, backgrounds, word stickers, labels, cut-out character, UI decor
- `src/Zapis01.tsx`: Запис №1 · Започвам от нулата (25 s)

Cut-outs live in `public/private/` (face_{neutral,smile,sideeye,surprised,hmm,wink}.png, body_{stand,stand2,crossed,shrug,shrug2,point,laptop,wave}.png, body_outfit.png (paper-doll body: the flat-lay outfit, pose "outfit"), cut from the generated face and body sheets) and are
**not committed**. To render:

```
npm install
npx remotion render src/index.ts Zapis01 out/zapis-01.mp4
```
