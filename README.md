# Jersey Sport KE

A Kenyan football jersey storefront prototype built with Next.js, React, TypeScript, and Tailwind CSS. Browse a sample catalogue, explore jersey details and sizes, and view example match listings.

## Features

- Product catalogue and category filtering.
- Jersey detail pages with size selection and stock displays.
- Match cards, countdowns, reviews, and responsive navigation.
- About, contact, and FAQ pages.
- JSON endpoints at `/api/products` and `/api/matches`, backed by bundled sample data.

## Project status

This is a storefront prototype. Product, stock, review, and fixture data are examples in `src/lib/data.ts`. The add-to-cart interaction displays local feedback; it does not create a persistent order. The contact form displays a confirmation without sending a message. Checkout, payment processing, and a persistent database are not implemented.

This repository preserves the initial implementation. [JerseySport_KE](https://github.com/Tonnybraxton/JerseySport_KE) contains a separate iteration with additional storefront components and product images.

## Run locally

Use a Node.js version compatible with the Next.js version pinned in [package.json](package.json), plus npm.

```sh
git clone https://github.com/Tonnybraxton/JerseySportKE.git
cd JerseySportKE
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Serve a completed build |

## Source guide

| Path | Contents |
| --- | --- |
| [src/app](src/app) | Pages and JSON route handlers |
| [src/components](src/components) | Storefront interface components |
| [src/lib/data.ts](src/lib/data.ts) | Sample catalogue, fixtures, and reviews |
| [src/lib/types.ts](src/lib/types.ts) | Shared data types |
| [public](public) | Static assets |

## Contributing

Describe the problem and reproduction steps in an issue. For a pull request, keep the change focused, include screenshots for interface changes, and report the lint/build checks you ran. Follow [AGENTS.md](AGENTS.md) when using coding assistants.

## License

No project license file is currently included.
