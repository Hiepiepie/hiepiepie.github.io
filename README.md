# Portfolio

Lightweight Three.js portfolio: a scroll-driven 3D "delivery pipeline" (Code, Build, Scan, Deploy, Run, Observe) over a static, no-JS-readable page. Vanilla TypeScript + Vite + three. Static output, no third-party requests.

## Commands

```sh
npm run dev      # Vite dev server
npm run build    # typecheck + production build -> dist/
npm run size     # size-limit budgets on dist/ (run build first)
npm test         # Playwright smoke tests (builds + serves preview on :4173)
```

First test run: `npx playwright install chromium`.

## Editing content

All copy, links, stages and tools live in `src/content.ts`. The CV is `public/Hieu_Le_CV.pdf`.

## Budgets (gzip, enforced by `npm run size` and CI)

| Asset | Limit |
| --- | --- |
| Entry JS (`dist/assets/index-*.js`) | 20 kB |
| All JS combined (entry + lazy three/engine/scene chunks) | 200 kB |
| CSS | 12 kB |

## Deploy to GitHub Pages

1. Name the repo `<user>.github.io` (user site, base `/`).
2. Settings, Pages, Source: **GitHub Actions**.
3. Push to `main`. `.github/workflows/deploy.yml` audits, builds, checks size, runs tests, then deploys.
4. Optional custom domain: set it under Pages settings (add `public/CNAME` to keep it across deploys).

Pull requests run the same checks without deploying.

## Security posture

- Strict Content-Security-Policy, no inline script or third-party origins.
- Zero third-party requests (asserted by the smoke test); fonts, assets and the CV are self-hosted.
- All GitHub Actions pinned by full commit SHA.
- Renovate (weekly, grouped dev deps) keeps actions and dependencies current.
- Least-privilege workflow permissions: `contents: read` globally; `pages: write` and `id-token: write` only on the deploy job.
- `npm audit --audit-level=high` runs in CI.
