# rachel-coach

Repository: [mysk/rachel-coach](https://github.com/mysk/rachel-coach)

Holding page for [Rachel Dawson Coaching](https://rachel.coach). Built with Next.js App Router; currently shows a coming-soon / update-in-progress page.

## Stack

- [Next.js](https://nextjs.org/) 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS

## Getting started

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `pnpm dev`    | Start the dev server     |
| `pnpm build`  | Production build         |
| `pnpm start`  | Run the production build |
| `pnpm lint`   | Run ESLint               |

## Project layout

- `app/` — routes, layout, and global styles
- `components/ui/` — shared UI primitives (currently `Button`)
- `lib/` — utilities (`cn` helper)
- `public/` — fonts, brand imagery, and icons
