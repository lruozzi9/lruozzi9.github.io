# Lorenzo Ruozzi — personal site

Personal site and CV, built with [Astro](https://astro.build) and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

Content lives in `src/data/profile.ts`; the home page and the printable CV at `/cv/` both read from it.
Open-source stats are fetched from the GitHub API at build time (set `GITHUB_TOKEN` to avoid rate limits).
