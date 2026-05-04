# spokane-activations

GSCG x USL Spokane — sponsorship activation strategies landing page.

Built with [Next.js](https://nextjs.org), originally designed in [v0](https://v0.app), now deployed as a static site to **GitHub Pages**.

---

## Deploy to GitHub Pages — one-time setup

After pushing this code to `https://github.com/mateosandoval10/spokane-activations`:

1. Go to the repo on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` (or click *Run workflow* on the **Deploy to GitHub Pages** action). The workflow in `.github/workflows/deploy.yml` will build and publish the site.
4. Once green, your site is live at the URL shown on the Pages settings screen.

### Custom domain
Still on the **Pages** settings page, enter your domain under **Custom domain** and follow GitHub's DNS instructions. The workflow already adds the required `.nojekyll` file. No code changes needed.

### If you skip the custom domain
Your site will live at `https://mateosandoval10.github.io/spokane-activations/`. For asset paths to resolve, uncomment these two lines in `next.config.mjs`:

```js
basePath: '/spokane-activations',
assetPrefix: '/spokane-activations/',
```

---

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

To preview the production static export locally:

```bash
pnpm build
npx serve out
```

---

## Editing this site

This repo is the source of truth. Edit the components under `/components` directly (or use Claude Code to make edits for you), commit, push — GitHub Actions handles the rest.

The original v0 project lives at [v0.app/chat/spokane-velocity-website-eINGQI3KObm](https://v0.app/chat/spokane-velocity-website-eINGQI3KObm) but is no longer wired to auto-push to this repo.
