# Tenex Scaffold

A premium Next.js starter template — **clone, hack, ship.**

Built for speed. Every project that leaves this scaffold looks like it came from the same studio — premium dark UI, consistent design language, zero config friction. Go from idea to deployed product in minutes, not hours.

---

## Philosophy

| Principle | What it means |
|---|---|
| **Clone & Hack** | Have an idea? Duplicate this repo, drop in your brief, and start building. No setup, no boilerplate wrestling. |
| **Unforgiving Design** | Every project ships with the same premium, dark-mode-first design language. It looks good by default — not "good enough." |
| **Ship Instantly** | Deploy-ready out of the box. One command to Vercel, Netlify, or any Node host. |

---

## Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) |
| **UI** | [React 19](https://react.dev) |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com) — utility-first, no custom classes |
| **Fonts** | [Geist](https://vercel.com/font) (Sans + Mono) via `next/font` |
| **Icons** | [Lucide React](https://lucide.dev) |
| **Utilities** | `clsx` + `tailwind-merge` via `cn()` helper |
| **Language** | TypeScript 5 (strict mode) |

---

## Quick Start

```bash
# 1. Clone or use as template
git clone https://github.com/<your-username>/tenex-scaffold.git my-new-project
cd my-new-project

# 2. Install dependencies
npm install

# 3. Set up environment (if needed)
cp .env.example .env.local

# 4. Start developing
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you're live.

---

## Project Structure

```
tenex-scaffold/
├── src/
│   ├── app/
│   │   ├── api/            # API route handlers
│   │   ├── globals.css     # Design tokens, keyframes, animation utilities ONLY
│   │   ├── layout.tsx      # Root layout (fonts, metadata)
│   │   ├── loading.tsx     # Route-level loading skeleton
│   │   ├── not-found.tsx   # Styled 404 page
│   │   └── page.tsx        # Landing page / your app entry point
│   ├── lib/
│   │   ├── cn.ts           # clsx + tailwind-merge utility
│   │   └── mockData.ts     # Example data layer (replace with your DB)
│   └── types/
│       └── index.ts        # Shared TypeScript interfaces
├── public/                 # Static assets
├── AGENTS.md               # AI agent coding rules
├── .env.example            # Environment variable template
└── package.json
```

---

## Architecture Rules

These rules keep the codebase consistent across every project built from this scaffold:

1. **No custom CSS classes.** All styling lives inline in components as Tailwind utility classes (`className="..."`).
2. **`globals.css` is sacred.** Only `:root` design tokens, `@keyframes`, and animation utilities go here. No layout, no component styles.
3. **Use `cn()` for conditional classes.** Import from `@/lib/cn` — it merges Tailwind classes intelligently.
4. **Shared types live in `@/types`.** Don't define interfaces inline in components.
5. **Design tokens define the palette.** The CSS variables in `:root` are your brand. Change them once, everything updates.

> See [`AGENTS.md`](./AGENTS.md) for the full AI-agent-facing ruleset.

---

## Design Tokens

The default palette is dark-mode-first with a violet accent:

| Token | Value | Purpose |
|---|---|---|
| `--color-bg-primary` | `#09090b` | Page background |
| `--color-bg-secondary` | `#18181b` | Card / surface background |
| `--color-bg-tertiary` | `#27272a` | Borders, dividers |
| `--color-accent` | `#a78bfa` | Primary accent (violet-400) |
| `--color-success` | `#34d399` | Positive states |
| `--color-warning` | `#fbbf24` | Warning states |
| `--color-danger` | `#f87171` | Error states |

To rebrand: edit the `:root` block in [`globals.css`](./src/app/globals.css).

---

## Starting a New Project

```bash
# 1. Use GitHub's template feature, or:
git clone https://github.com/<your-username>/tenex-scaffold.git my-project
cd my-project
rm -rf .git && git init

# 2. Update package.json name
# 3. Update layout.tsx metadata (title, description)
# 4. Replace page.tsx with your app
# 5. Replace mockData.ts with your data layer
# 6. Ship it
```

---

## Deploy

### Vercel (recommended)

```bash
npx vercel
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new) for automatic deploys on every push.

### Other platforms

```bash
npm run build   # Produces optimized production bundle
npm start       # Starts production server
```

Works anywhere Node.js runs — Netlify, Railway, Fly.io, Docker, etc.

---

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

---

## License

MIT — use it, fork it, ship it.
