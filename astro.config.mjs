// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages serves a project site at https://USERNAME.github.io/REPO-NAME/
// The deploy workflow fills in SITE and BASE automatically, so you do not need
// to edit these. The fallbacks are only used when building on your own computer.
export default defineConfig({
  site: process.env.SITE ?? 'http://localhost:4321',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
});
