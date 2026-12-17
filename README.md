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

## Editing the content

All project, experience and skills copy is in `src/data/projects.ts`. Each project gets a page at `/work/<slug>`. The three interactive demos (WordChain phone, Senate map, polling place finder) are in `src/components`, with their styles in `src/components/demos.css`.

Contact form messages are saved to the `contacts` table. Each message starts with the topic the sender picked, for example `[Contract project]`.

Vite needs Node 18 or newer.
