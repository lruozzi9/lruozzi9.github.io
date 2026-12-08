# Lorenzo Ruozzi — personal site

Personal site and CV, built with [Astro](https://astro.build) and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output in dist/
```

Texts live in `src/data/en.ts` and `src/data/it.ts` (shared data in `src/data/shared.ts`); English is served at `/` and `/cv/`, Italian at `/it/` and `/it/cv/`.
Open-source stats are fetched from the GitHub API at build time (set `GITHUB_TOKEN` to avoid rate limits).
