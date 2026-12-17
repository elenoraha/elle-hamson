# Elle Hamson

Portfolio site for ellehamson.com. React and TypeScript, deployed as a Cloudflare Worker that serves the built site and handles the contact form (`worker/index.ts`). Contact messages go to a D1 database.

## Run it locally

```bash
npm install
npm run dev            # the site, with hot reload (contact form not available)
npm run build && npx wrangler dev   # the full Worker, including /api/contact
```

## Deploy

Cloudflare builds from the `main` branch with `npm run build`, then deploys with `npx wrangler deploy`. Settings are in `wrangler.toml`.

## Turn on the contact form database

Until this is done, the form asks people to email instead.

```bash
npx wrangler login
npx wrangler d1 create elle-hamson
# paste the database_id it prints into wrangler.toml and uncomment the [[d1_databases]] block
npx wrangler d1 execute elle-hamson --remote --file=schema.sql
```

Read messages with:

```bash
npx wrangler d1 execute elle-hamson --remote --command "SELECT * FROM contacts ORDER BY id DESC"
```

## Editing the content

All project, experience and skills copy is in `src/data/projects.ts`. Each project gets a page at `/work/<slug>`. The three interactive demos (WordChain phone, Senate map, polling place finder) are in `src/components`, with their styles in `src/components/demos.css`.

Contact form messages are saved to the `contacts` table. Each message starts with the topic the sender picked, for example `[Contract project]`.

Vite and wrangler need Node 20 or newer.
