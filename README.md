# Whisperspace OBR Rules Extension

Shared Whisperspace rules reference extension for Owlbear Rodeo.

## Build

```bash
npm install
npm run build
```

The live rules reference manifest is served from `../sheet/dist/rules/manifest.json`.
Run `npm run deploy:live` after manifest changes. It copies the manifest into the sheet's public assets and rebuilds the sheet, whose `dist/` directory is Apache's document root.

## Development

```bash
npm run dev
```

## Manifest

Load `https://obr.whisperspace.com/rules/manifest.json` in Owlbear Rodeo.

## Rules UI Source
- The extension now hosts the live docs experience from `https://docs.whisperspace.com` inside the OBR popover.
- This keeps OBR rules browsing aligned with the docs site (search, chapter tree, link behavior, and styling updates).
- Optional override:
  - `VITE_WHISPERSPACE_DOCS_URL` (defaults to `https://docs.whisperspace.com`)

## Hosting
- Target: `https://obr.whisperspace.com/rules/manifest.json`
- The live popover is `/rules.html` on the sheet host, which opens the docs site. The rules extension's standalone `dist/` is a development build and is not served by Apache.

## Related Repos

- Character sheet extension: `whisperspace-obr-extension`
- SDK: `whisperspace-sdk`
- Rules API: `whisperspace-rules-api`
