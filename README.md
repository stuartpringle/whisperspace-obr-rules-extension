# Whisperspace OBR Rules Extension

Manifest-only. Load `https://obr.whisperspace.com/rules/manifest.json` in Owlbear Rodeo.

- The popover is `/rules.html` on the sheet host (`../sheet/public/rules.html`), which opens https://rules.whisperspace.com, so the OBR rules reference always matches the docs site.
- This repo owns `public/manifest.json` and its toolbar icon (`icon-rules.svg`, an open book, served from `/rules/`). After changing the manifest: `npm run sync:sheet` (copies it into `../sheet/public/rules/`), then deploy the sheet.
- `npm run check` validates the manifest (also run in CI).

The old standalone React app (its own data copies) was retired on 2026-12-05; see git history before that date.
