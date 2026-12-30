# AGENTS.md: ferrumpipe-ru (DEA output, private)

Client-side code of https://ferrumpipe.ru/, decoded by DEA. Status: **done**. Source: live. Stack: GSAP; iife (esbuild/rollup/other); single hoisted bundle.

Read from summary to detail. Stop as soon as you have what you need.

1. `manifest.json`: site, stage statuses, counts, and every file with size and purpose. Schema: dea.manifest/v1.
2. `report.json` (or `report.md`): stack signals, runtime per page, what was blocked or skipped.
3. `modules/index.json`: one line per module (purpose, bytes, files). Pick modules here; do not open `_pretty/` first.
4. `modules/graph.json`: entry points, imports/exports between modules, which module owns which shader.
5. Files: `modules/app/*` (site code), `modules/vendor/*` (libraries), `shaders/static/*`, `shaders/runtime/*`, `tokens/tokens.json`, `source/original/*` (if source maps existed).

Rules for reading
- Files over 256 KB are split into `.partN` files. `source/shipped/` holds the raw bytes; prefer `modules/`.
- Module names are DEA guesses from class and function names; byte offsets in the first line point back to the shipped file.
- Token names are guesses; values are measured from computed styles.
- Runtime data comes from headless Chrome with SwiftShader. GPU timings are not real-device numbers.

Largest app modules
- `app/001_m4692.js` (86 KB): top-level code
- `app/002_m8764.js` (43 KB): top-level code
- `app/000_m2454.js` (22 KB): top-level code
- `app/019_m7312.js` (1 KB): top-level code
- `app/022_m5178.js` (1 KB): top-level code
- `app/021_m1235.js` (1 KB): top-level code
- `app/046_m3530.js` (1 KB): top-level code
- `app/099_m8543.js` (1 KB): top-level code
- `app/090_m5260.js` (1 KB): top-level code
- `app/051_m4279.js` (1 KB): top-level code
- `app/083_m4634.js` (1 KB): top-level code
- `app/052_m8659.js` (0 KB): top-level code

Deploy
- Root is a static site project. `npm install && npm run build` writes `dist/`; `npm run preview` serves it on port 4173.
- `vercel.json` holds the Vercel settings (framework none, build `npm run build`, output `dist`). Shifat imports and deploys it himself. Agents never touch Vercel.
- The repo must stay private.

Limits: public, client-side code only. Private study copy. Do not make public or redistribute.
