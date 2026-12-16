# thinterberger.github.io

Personal website, built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

```sh
bun install
bun run dev       # dev server at http://localhost:4321
bun run build     # static site in dist/
bun run preview   # serve dist/
bun run check     # self-check: GitHub stats fallback
```

- Blog posts: `src/content/blog/*.md`
- Projects: `src/data/projects.ts` (stars/language/forks fetched from GitHub at build time, omitted if unavailable)
- CV: `public/cv.pdf`
