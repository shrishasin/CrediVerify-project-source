# CrediVerify (Frontend-Only Demo)

<p align="center">
  <a href="https://crediverify-project-source.onrender.com/" target="_blank" rel="noopener noreferrer">
    <img src="crediverify-preview.png" alt="CrediVerify – AI Credit Scoring Live Preview" width="100%" />
  </a>
</p>

*Click the preview image above to open the live website: [https://crediverify-project-source.onrender.com/](https://crediverify-project-source.onrender.com/)*

CrediVerify is an alternative credit scoring web application running as a **frontend-only static site** with local demo state (`localStorage`) and simulated calculations.

## Technologies Used

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Local Development

```sh
npm install
npm run dev
```

## Production Build

```sh
npm run build
npm run preview
```

## Deploying on Render (Static Site)

1. Create a new **Static Site** on Render connected to this repository (or deploy using `render.yaml`).
2. Set **Build Command** to `npm install && npm run build`.
3. Set **Publish Directory** to `dist`.
4. Ensure SPA rewrite rule `/*` -> `/index.html` is enabled (included in `render.yaml`).
5. No environment variables are required.
