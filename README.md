# Zivah Styles

A premium fashion e-commerce storefront built with React, TanStack Router, and Tailwind CSS v4.

## Tech Stack

- **Framework**: [TanStack Start](https://tanstack.com/start) (React 19, SSR)
- **Router**: [TanStack Router](https://tanstack.com/router) (file-based routing)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com) + custom design tokens
- **UI Components**: [shadcn/ui](https://ui.shadcn.com) (Radix UI primitives)
- **State**: React Context (cart, wishlist, compare, recently viewed)
- **Build Tool**: [Vite](https://vite.dev) + TanStack Start Vite plugin
- **Package Manager**: npm (or Bun)

## Features

- 🛍️ Product catalog with filtering, sorting, and search
- 🛒 Cart with coupon codes and free-shipping threshold
- ❤️ Wishlist with localStorage persistence
- 🔍 Command-palette search (`Cmd+K`)
- ↔️ Side-by-side product comparison (up to 3 items)
- 📦 Collection pages (dresses, shirts, co-ords, ethnic wear, etc.)
- 📱 Fully responsive — mobile-first design
- 🎨 Luxury design system (Cormorant Garamond + DM Sans, gold accent, warm ivory)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v20 or later (or [Bun](https://bun.sh) v1.x)

### Install & Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── site/          # App-specific components (Header, Footer, ProductCard, …)
│   └── ui/            # shadcn/ui primitives (Button, Dialog, Sheet, …)
├── hooks/             # Custom React hooks
├── lib/
│   ├── products.ts    # Product catalog & helpers
│   ├── collections.ts # Collection definitions
│   ├── shop-store.tsx # Cart / wishlist / recently-viewed context
│   └── compare-store.tsx # Compare context
├── routes/            # TanStack Router file-based routes
│   ├── __root.tsx     # Root layout (Header, Footer, Providers)
│   ├── index.tsx      # Home page
│   ├── shop.tsx       # Shop / catalog page
│   ├── collection.$slug.tsx  # Collection pages
│   ├── product.$id.tsx       # Product detail page
│   └── wishlist.tsx   # Wishlist page
├── styles.css         # Global styles + Tailwind v4 design tokens
├── router.tsx         # Router instantiation
└── server.ts          # SSR server entry
```

## Design System

Custom design tokens defined in `src/styles.css`:

| Token | Value |
|---|---|
| `--canvas` | Warm ivory `oklch(0.975 0.006 80)` |
| `--ink` | Deep charcoal `oklch(0.18 0.005 60)` |
| `--accent` | Warm gold `oklch(0.72 0.085 75)` |
| Font display | Cormorant Garamond |
| Font body | DM Sans |

## Deployment (Vercel)

The project is configured for deployment on **Vercel**:

- `vite.config.ts` uses the standard `@tanstack/react-start` Vite plugin (no platform-specific config).
- `npm run build` outputs static assets to `dist/client` and an SSR bundle to `dist/server`.
- `api/index.ts` is a Vercel Edge Function that wraps the SSR `fetch` handler from `dist/server/server.js`.
- `vercel.json` sets the build command/output directory and rewrites all non-asset routes to the SSR function so server-rendered pages work.

### Steps

1. Push this repo to GitHub (or your Git provider of choice).
2. In Vercel, click **Add New → Project** and import the repo.
3. Vercel auto-detects the settings from `vercel.json` — no manual configuration needed.
4. Deploy. Static assets are served directly; all page routes are rendered via the Edge Function.

You can also deploy from the CLI:

```bash
npm i -g vercel
vercel
```

## License

MIT
