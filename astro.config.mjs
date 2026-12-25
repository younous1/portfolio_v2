// @ts-check
import { defineConfig } from 'astro/config';

// On GitHub Actions the owner and repository name are known, so the public URL
// and the base path are derived from them. Locally the site is served from "/".
// With a custom domain, set `site` by hand and drop `base`.
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo?.toLowerCase() === `${owner?.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : undefined,
  base: repo && !isUserSite ? `/${repo}` : '/',
  trailingSlash: 'always',
});
