# Elle Hamson

Portfolio site. React and TypeScript on Cloudflare Pages, with a Worker API and a D1 database for contact messages.

## Run it locally

```bash
npm install
npm run dev
```

The contact form and the project index talk to `/api/*`. Those routes run as Cloudflare Pages Functions. To try them with the database:

```bash
npm run build
npx wrangler d1 execute elle-hamson --local --file=schema.sql
npx wrangler pages dev dist
```

Create the hosted database once, put its id in `wrangler.toml`, then apply the schema:

```bash
npx wrangler d1 create elle-hamson
npx wrangler d1 execute elle-hamson --remote --file=schema.sql
npx wrangler pages deploy dist
```

## Private interfaces

This repository is the public site. It does not contain the source for Voter Formation Project, Wordchain, or Skin Perry.

Each of those can be deployed from its own private repository. Set the matching variable at build time and the case study embeds that deployment:

```bash
VITE_DEMO_VFP=https://example.com
VITE_DEMO_WORDCHAIN=https://example.com
VITE_DEMO_SCOTT=https://example.com
```

See `.env.example`.
