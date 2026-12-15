# COMMA recovery V1
Independent React/Vite prototype of the public marketing site, not the agent backend. Original production source has not been recovered. See [audit](RECOVERY_V1.md).
 
Node 22:
```sh
npm install
npm run dev
npm run test
npm run typecheck
npm run build
npm run preview
npm run audit
```
No deployment. The audit makes bounded, anonymous requests to public same-origin URLs only; stop on 403/429. Generated reports are excluded from Git. No original code, media or credentials are committed. The upstream project is AGPL-3.0; check scope and license before importing any source. The prototype uses original placeholder copy and explicitly simulated interactions.