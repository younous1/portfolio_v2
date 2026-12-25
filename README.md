# Portfolio

Personal portfolio built with [Astro](https://astro.build) and published on GitHub Pages.

## Requirements

Node.js 22.23.4 or newer, even-numbered releases only (22, 24, 26). The current LTS is a good choice.

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Installs the dependencies                     |
| `npm run dev`     | Starts the local site on `localhost:4321`     |
| `npm run build`   | Builds the static site into `dist/`           |
| `npm run preview` | Serves the built site locally                 |

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it.
In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

The public URL and base path come from the repository name (see `astro.config.mjs`),
so nothing needs to be edited when the repository is renamed.

## Structure

```
src/
  layouts/   page shells shared by every page
  pages/     one file per route
  styles/    global CSS and design tokens
public/      files served as they are (favicon, ...)
```
