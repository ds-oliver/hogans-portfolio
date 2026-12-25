# Marlen Solutions site

The site for Marlen Solutions LLC, at https://marlensolutions.com. A Next.js 15 static export with two Cloudflare Pages Functions, hosted on Cloudflare Pages.

```bash
npm install
npm run build        # static site in out/
npx serve out        # view it
npm run dev          # dev server
```

On Node 25, prefix `npm run dev` with `NODE_OPTIONS=--no-experimental-webstorage`.

- `src/app`: routes, metadata, and color tokens
- `src/components/home`: the homepage
- `src/content/diagrams`: architecture diagrams and their captions
- `functions/api`: contact form and GitHub data
- `docs/MARLEN_SITE_REBUILD.md`: design and content rules
