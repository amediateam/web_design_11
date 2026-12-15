# V1 — discovery and independent scaffold
Date: 2026-12-15. Target https://comma.surf/; public marketing site, not https://app.comma.surf/.
 
## Evidence
- Public page and navigation were retrieved through a text web reader. Raw response bytes, browser runtime and script tags were not exposed.
- Direct curl from the execution environment failed: curl (6) Could not resolve host: comma.surf. No HTTP status was observed. robots.txt and sitemap.xml could not be opened by the text reader. No confirmed production source maps, chunks, or bundler fingerprint.
- Official source repository linked by the site: https://github.com/AFK-surf/Comma ; main commit ae409afd9de8e446ed07c28b7831424a1cdc8b2e ; AGPL-3.0. Its clients/apps/web tree (10b2cec8d7c3168c87cfd2d9d16587592619b2d9) returned 25 entries, including src/main.tsx, src/core.worker.ts, src/connect-core.ts, src/collab.tsx, src/share.tsx, src/task-panel.tsx, vite.config.ts, wrangler.worker.ts. These are upstream app files, not proven marketing modules. No upstream code imported.
- 17 unique navigation destinations including home observed; Guides resolves to /blog. Product sign-up points to app.comma.surf, separate origin. No claim of exhaustive route discovery.
- Home text shows five use-case categories, personal/team demos, privacy controls, device overview, weekly receipt and FAQs. Behavior and geometry were not observed. 
## Mapping (observed UI → inferred new module)
| Observable feature | New module | Status |
|---|---|---|
| Shared navigation | src/components/SiteHeader.tsx | INFERRED |
| Home hero and calls to action | src/components/Hero.tsx | INFERRED |
| Five category controls | src/features/UseCases.tsx | INFERRED |
| Personal/team demos | src/features/ModeDemo.tsx | INFERRED |
| FAQ section | src/components/Faq.tsx | INFERRED |
| 16 non-home URLs | src/pages/RoutePlaceholder.tsx | HOLD / placeholder |
| Route table | src/config/routes.json | OBSERVED URL, inferred router |
| Browser hooks, API services, original CSS and lazy chunk graph | none | HOLD |
 
## Acceptance
Route evidence: observed. Build/typecheck/test: pending CI. Original JS, source map recovery, framework identification, full content, exact API and env contract, responsive, motion, pixel diff: HOLD.
The scaffold is a new implementation using React Router and lazy import; these choices are not proven original. No live agent calls or mutations. Audit results must be reviewed before any reconstruction claims.