# ferrumpipe.ru decoded by DEA

Source: https://ferrumpipe.ru/  
Collected: 2026-12-30T09:07:35.064Z  
DEA run: 2026-12-30T09:12:28.578Z

Client-side code only, as any visitor's browser receives it. No server code, no logins, nothing behind auth. Private study copy: do not publish or deploy.

## Stages

| Stage | Status | Details |
|---|---|---|
| collect | done | pages: 5, files: 206, blocked: 0, pending: 0 |
| assets | done | candidates: 12, saved: 11, notFound: 1, tooBig: 0 |
| sourcemaps | skipped | no public source maps |
| detect | done | signals: [object Object], bundler: iife (esbuild/rollup/other), shape: single hoisted bundle, jsFiles: 1, firstPartyJs: 1, webgl: false, webgpu: false, wasm: false, generator:  |
| split | done | modules: 100, shaders: 0, runtimeShaders: 0, wgslStatic: 0, classes: 1 |
| tokens | done | tokens: 77, siteVars: 0, breakpoints: desktop, mobile |
| webgpu | skipped | no WebGPU use found |
| wasm | skipped | no WebAssembly found |
| workers | skipped | no workers, service workers or worklets |
| audio | skipped | no Web Audio contexts created |
| canvas | skipped | no Canvas 2D drawing or OffscreenCanvas |
| dom | skipped | no web components, shadow DOM or iframes |
| site | done | dist/: 5 page(s), 222 files, 28.0 MB, 0 files rewritten to local paths, 0 third-party host(s) mirrored under /_ext.. build: npm run build, output: dist |
| report | done | counts: [object Object] |
| publish | done | repo: https://github.com/shifatmasud/ferrumpipe-ru-dea, visibility: private |

## What the site is built with

- **GSAP** (library): GreenSock markers
- Bundler / format: iife (esbuild/rollup/other); shape: single hoisted bundle; first-party JS files: 1
- WebGL: no; WebGPU: no; WebAssembly: no

## Collected

- Pages: 5 (https://ferrumpipe.ru/, https://ferrumpipe.ru/pricing/, https://ferrumpipe.ru/fencing/, https://ferrumpipe.ru/gates/, https://ferrumpipe.ru/security/)
- Shipped files: 217, 27.91 MB (JS 1, CSS 1)
- Assets (images, fonts, media, models): 209, 27.38 MB

## Runtime per page

| Page | Viewport | Title | Graphics contexts | Programs | Draw calls | Frames | Compiled shaders | Requests |
|---|---|---|---|---|---|---|---|---|
| fencing | desktop | Металлические ограждения — Ferrumpipe | - | 0 | 0 | 3792 | 0 | 26 |
| fencing | mobile | Металлические ограждения — Ferrumpipe | - | 0 | 0 | 288 | 0 | 25 |
| gates | desktop | Ворота и калитки — Ferrumpipe | - | 0 | 0 | 4061 | 0 | 22 |
| gates | mobile | Ворота и калитки — Ferrumpipe | - | 0 | 0 | 290 | 0 | 21 |
| home | desktop | Ferrumpipe — Производство металлических заборов и ограждений | - | 0 | 0 | 3101 | 0 | 221 |
| home | mobile | Ferrumpipe — Производство металлических заборов и ограждений | - | 0 | 0 | 414 | 0 | 30 |
| pricing | desktop | Прайс-лист — Ferrumpipe | - | 0 | 0 | 2984 | 0 | 14 |
| pricing | mobile | Прайс-лист — Ferrumpipe | - | 0 | 0 | 170 | 0 | 13 |
| security | desktop | Дополнительная защита — Ferrumpipe | - | 0 | 0 | 3863 | 0 | 16 |
| security | mobile | Дополнительная защита — Ferrumpipe | - | 0 | 0 | 284 | 0 | 15 |

## Code

- Modules: 100 (see modules/INDEX.tsv). Classes found: 1.
- Shaders from the code: 0 GLSL, 0 WGSL. Compiled at runtime: 0 GLSL, 0 WGSL.

## Layout

- source/pages: HTML as served. source/shipped/<host>/: every JS/CSS/wasm file byte for byte. source/original/: files recovered from public source maps (if any). source/manifest.json: URL to file map.
- modules/: app/ and vendor/ modules (prettified), _pretty/ whole-file prettified copies, INDEX.tsv, class_inventory.md, _analysis/toplevel.tsv.
- shaders/: static/ (from the code), runtime/ (what the browser compiled), INDEX.tsv.
- tokens/: tokens.json (dot notation, per breakpoint), tokens.flat.json, tokens.css, site-vars.json.
- runtime/: per page and viewport: report.json, styles.json, rendered.html, dom_outline.txt, tech.json, screenshots. Plus detect.json and tech summaries.
- wasm/: binaries info and WAT (if any).
- package.json, scripts/, vercel.json: deploy-ready static build. `npm run build` writes dist/. See README "Deploy".
- serve-local.mjs: fallback local preview, `node serve-local.mjs` then open http://localhost:4321/ (127.0.0.1 only).
