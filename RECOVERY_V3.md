# COMMA V3 — scene/motion evidence laboratory
Baseline c093eed9c61169154e0586b137db22ad52400ed9. V2 artifact 16861963836 SHA-256 ddafa379f643d3d759053762a1fe40514c100d4fd8a5e29c608d4f1eb85c32a9; nested V1 SHA-256 85f2a15d21699647ac0b7d64365bcadf7052b1e6993bc2fedbc709c46de49827. Both independently verified locally. 32 pending candidates (31 maps, status-indicator JS); historical 22 map 404s excluded.
 
## Confirmed imports
Hero imports Scene, Parts, Home Tasks, Window Bar. Parts, Window Bar, Duo and Mobile Demos import Scene. Home Tasks imports Parts and preload helper, dynamically imports Status Indicator. Stage Editor and Drag have ResizeObserver signals; neither has static imports in V2. Main dynamically loads controllers. Scene has 441 function-like nodes, RAF and IO; these are not proven business algorithms.
 
## New labs
Motion AST captures literal selectors, event names, observer/RAF calls and numeric argument locations. CSS captures scoped declarations, keyframe step labels, media conditions. All values are evidence, not accepted integrated tokens. Independent scene-lab math (progress, interpolation, bounded drag, RAF lifecycle) is a tested reference implementation, NOT recovered original formulas; no production UI change. Browser compares four routes × three viewport sizes with screenshots, RGB diff and windowed luminance SSIM; tests all 17 local routes at three widths plus local category/team toggles. No external mutations; same-origin GET/HEAD only; stop on 403/429, no known 404 requests. Third-party resource blocking and reduced motion limit parity claims.
 
## Gates
V2 integrity PASS; V3 CI and runtime evidence pending. Original formula semantics, exact cascade, responsive parity, motion parity, React identification and complete graph remain HOLD. No third-party source copied, no deployment. Original screenshots only diagnostic; no pixel-perfect claims.

## V2 reinspection register
See evidence/v3-baseline-register.json for exact observed import relationships, 32 pending targets, verified nested artifact digests and measured HTML/CSS facts. Main CSS: 463 distinct custom-property names and 45 media queries; Scenes: 366/9; Mobile: 184/11. Home initial HTML: 199 SVGs, zero canvas, 61 buttons, 19 sections and 401 distinct classes. Runtime-created canvases not ruled out. V3 run 49509580350 is associated with executable commit 667040c1ca54bae5f7a8a68ad6eae86d9a2ce63f. At this checkpoint install, unit tests, typecheck, build and V2/V1 artifact preservation steps succeeded; audit/browser/artifact acceptance not yet available. This evidence-only commit does not change tested executable code.

## Static CI result and runner repair
Run 49509580350: 20/20 tests, typecheck, build, nested archive integrity and static audit PASS. Artifact 16862969816 independently verified. 90 requests (58 HTTP 200, 32 HTTP 404); all 32 prior pending targets attempted, no known 404s retried, queue exhausted; 57 V2 hashes matched. 42 JS, 12 CSS, 4 HTML profiles; 2,123 scoped token declaration records and 76 keyframes. New StatusIndicator export confirmed with pointer, keyboard and resize events. No 403/429. The run failed because Chromium install does not support Ubuntu 26.04; no browser tests ran. Pin Ubuntu 24.04 and reuse immutable static evidence instead of repeating original requests. Original formulas, cascade and browser parity remain HOLD.
