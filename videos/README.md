# SSS videos (Remotion)

Vertical 1080×1920 reels in the "SSS · дневник" kit, built with the `scrapbook-explainer` skill.

- `src/kit.tsx`: palette, backgrounds, word stickers, labels, cut-out character, UI decor
- `src/Zapis01.tsx`: Запис №1 · Започвам от нулата (25 s)

Cut-out photos live in `public/private/` (head_neutral / head_smile / head_smirk / body .png) and are
**not committed**. To render:

```
npm install
npx remotion render src/index.ts Zapis01 out/zapis-01.mp4
```
