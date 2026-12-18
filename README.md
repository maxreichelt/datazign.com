# Datazign

Public website for Datazign, Inc., a privately held cloud data company based in the San Francisco Bay Area.

The site describes the company and its platform. It is a static Astro site. Cloudflare Workers serves the built files through Wrangler.

## Run locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

The build is written to `dist/`.

## Deploy with Wrangler

`wrangler.jsonc` points Workers at `./dist`. There is no Worker script. The site is assets only, and unknown paths use `404.html`.

```sh
npm run deploy
```

`npm run deploy` builds the site and runs `wrangler deploy`, which uses the Cloudflare account already authenticated on the machine. To see the upload without publishing:

```sh
npx astro build
npx wrangler deploy --dry-run
```

## Pages

- `/` — overview
- `/platform` — storage, processing, and query
- `/customers` — how organizations use the platform
- `/company` — background and organization
