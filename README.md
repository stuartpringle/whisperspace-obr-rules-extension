# Whisperspace OBR Rules Extension

Manifest-only. Load `https://obr.whisperspace.com/rules/manifest.json` in Owlbear Rodeo.

- The popover is `/rules.html` on the sheet host (`../sheet/rules.html`, `../sheet/src/rules/`): a slim bar with a "Window size" menu (Compact / Normal / Large / Extra large, remembered per browser) above https://rules.whisperspace.com in a frame, so the OBR rules reference always matches the rules site. The sheet's and GM's "Read in the rules" open the same page as a popover (`?popover=1&to=<rules url>`).
- Keep `action.width`/`height` in step with `RULES_WINDOW` in `../sheet/src/rules/rulesWindowSize.ts`.
- This repo owns `public/manifest.json` and its toolbar icon (`icon-rules.svg`, an open book, served from `/rules/`). After changing the manifest: `npm run sync:sheet` (copies it into `../sheet/public/rules/`), then deploy the sheet.
- `npm run check` validates the manifest (also run in CI).

The old standalone React app (its own data copies) was retired on 2026-12-05; see git history before that date.
