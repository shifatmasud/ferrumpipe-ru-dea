# ferrumpipe-ru (PRIVATE)

**Keep this repository private.** Client-side code of https://ferrumpipe.ru/, collected by DEA for Shifat's personal study. The code belongs to its owners. Do not redistribute or make public. Any deploy is a private preview for Shifat only (pages carry noindex).

Start with [report.md](report.md). Agents: [AGENTS.md](AGENTS.md).

## Deploy

This repo is a static site project. No dependencies.

- `npm install && npm run build` writes the site to `dist/` (pages, JS, CSS, shaders, wasm, images, fonts, models), with links to the original site rewritten to local paths.
- `npm run preview` serves `dist/` at http://localhost:4173/. `npm run dev` builds, then previews.
- Vercel: import this repo from GitHub. Keep every setting at its default; `vercel.json` sets build command `npm run build` and output `dist`. Each push to main redeploys.
- Fallback: `node serve-local.mjs` serves the raw snapshot at http://localhost:4321/ and fetches anything missing from the live site.
- Anything the decode never saw (pages not visited, files loaded only after clicks) is not in `dist/` and will 404.
