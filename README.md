# React + Vite

## Local development

Keep runtime credentials in the repository-root `.env` (copy `.env.example` as a starting point). Do not place credentials under `public/`, because Vite copies that directory into the browser build.

Run `npm run dev` to start both the PHP API on port 8787 and Vite. Vite proxies `/api` requests to PHP, so the live-signal feed uses the configured providers during development.

## Production build

Run `npm run build` to produce `dist/`. The build also writes `dist/posts/<slug>/index.html` with each article's title, description, canonical URL, social metadata, and BlogPosting structured data. Serve these files before the SPA fallback so direct article links expose their metadata without JavaScript. Article content is still rendered by React.

Blog Markdown lives in `src/content/posts/`. Add `publishedAt: YYYY-MM-DD` when the publication date is known; reading time is calculated automatically. The sidebar displays the first three articles in the catalog order and links to `/posts`.

The posts library supports full-text search and a topic filter, stored in the URL as `q` and `tag` (for example, `/posts?q=delivery&tag=Agents`). Search terms are case insensitive and all terms must match. Opening an article from the library preserves the filters in its “All Posts” return link. The build generates `dist/posts/index.html` with library metadata alongside the article pages.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
