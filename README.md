# Whisperspace OBR Rules Extension

Shared Whisperspace rules reference extension for Owlbear Rodeo.

## Build

```bash
npm install
npm run build
```

Required workflow note:
- After every batch of changes, run `npm run build`.
- To publish to the live OBR host path used by `obr.whisperspace.com`, run:
  ```bash
  npm run deploy:live
  ```
  This rebuilds and syncs `dist/` into `/hdd/sites/stuartpringle/whisperspace-obr-extension/dist/rules/` so `https://obr.whisperspace.com/rules/manifest.json` resolves.

## Development

```bash
npm run dev
```

## Manifest

Load `dist/manifest.json` in Owlbear Rodeo after building.

## Rules UI Source
- The extension now hosts the live docs experience from `https://docs.whisperspace.com` inside the OBR popover.
- This keeps OBR rules browsing aligned with the docs site (search, chapter tree, link behavior, and styling updates).
- Optional override:
  - `VITE_WHISPERSPACE_DOCS_URL` (defaults to `https://docs.whisperspace.com`)

## Hosting
- Target: `https://obr.whisperspace.com/rules/manifest.json` (or separate subdomain if preferred)
- Build output: `dist/`
- Deploy model: build from this project directory and serve the `dist/` folder directly.

## Related Repos

- Character sheet extension: `whisperspace-obr-extension`
- SDK: `whisperspace-sdk`
- Rules API: `whisperspace-rules-api`
