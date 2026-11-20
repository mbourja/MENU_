# Happy Days Amsterdam (Render-ready)

This project is configured for static hosting on [Render](https://render.com/) using Vite + React.

## Local development

```bash
npm install
npm run dev
```

## Build locally

```bash
npm run build
npm run preview
```

## Deploy on Render

### Option 1: Blueprint (recommended)
1. Push this repository to GitHub/GitLab.
2. In Render, create a new Blueprint and point it to this repo.
3. Render will use `render.yaml` automatically.

### Option 2: Manual static site setup
- **Build Command**: `npm ci && npm run build`
- **Publish Directory**: `dist`
- Add SPA rewrite rule:
  - Source: `/*`
  - Destination: `/index.html`
  - Action: Rewrite

## Notes
- The app is a Single Page Application; the rewrite ensures deep links work.
- Node version is pinned through `.node-version`.
