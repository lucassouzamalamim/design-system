# Forge UI

A precision-crafted design system for React — built as a front-end portfolio project.

## What is this?

Forge UI is a production-grade component library demonstrating:

- **Real accessibility** — keyboard navigation, ARIA, focus management (Radix UI primitives)
- **True dark mode** — CSS variables that swap, no class duplication
- **TypeScript-first** — every prop documented with types and JSDoc
- **Interactive documentation** — Storybook with live controls and a11y audits

## Stack

| Layer | Tool |
|---|---|
| Framework | React 19 + TypeScript 6 |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 + CSS Variables |
| Primitives | Radix UI |
| Icons | Lucide React |
| Docs | Storybook 10 |

## Design Tokens

**Typography:** Cabinet Grotesk (headings) · General Sans (body) · IBM Plex Mono (code/data)

**Palette:**

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F6F7F9` | `#0C0E12` |
| `--surface` | `#FFFFFF` | `#15181E` |
| `--ink` | `#16181D` | `#ECEEF2` |
| `--primary` | `#2743D6` | `#5B73FF` |
| `--accent` | `#FF5C39` | `#FF6B4A` |

## Components

Button · Input · Select · Checkbox · Radio · Switch · Textarea · Badge · Avatar · Card · Dialog · Tooltip · Toast · Tabs · DropdownMenu · Alert · Skeleton · Table

## Getting Started

```bash
npm install
```

### Run Storybook

```bash
npm run storybook
# Opens at http://localhost:6006
```

### Type check

```bash
npm run typecheck
```

### Build Storybook (static)

```bash
npm run build-storybook
# Output: storybook-static/
```

## Deployment

### Vercel / Netlify

1. Run `npm run build-storybook`
2. Deploy the `storybook-static/` folder
3. Set build command to `npm run build-storybook` and output directory to `storybook-static`

### Chromatic

```bash
npx chromatic --project-token=<your-token>
```

Chromatic provides visual regression testing and hosted Storybook. Connect your repository at [chromatic.com](https://chromatic.com).

## Project Structure

```
src/
├── components/
│   └── <Component>/
│       ├── Component.tsx          # Component implementation
│       ├── Component.stories.tsx  # Storybook stories
│       └── index.ts               # Public exports
├── lib/
│   └── utils.ts                   # cn() helper (clsx + tailwind-merge)
├── stories/
│   ├── Introduction.mdx           # Welcome page
│   └── Tokens.stories.tsx         # Design token reference
└── index.css                      # Global styles + CSS variables
```
