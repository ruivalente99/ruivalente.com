# RUIVALENTE.COM — Software Architecture Guide

## 1. System Architecture & Boundaries

ruivalente.com is built with Next.js 16, React 19, TypeScript 6, Tailwind CSS v4, and Bun.

### Architectural Blueprint

```
ruivalente.com
├── app/
│   ├── api/projects/          -> Project metadata endpoints
│   ├── projects/[slug]/       -> Dynamic case study route
│   └── page.tsx               -> Bento dashboard root
├── proxy.ts                   -> Next.js 16 subdomain proxy routing
├── next.config.ts             -> Typed Next.js 16 configuration
├── eslint.config.mjs          -> ESLint 10 flat configuration
├── components/
│   ├── bento-grid.tsx         -> Dashboard layout container
│   ├── projects-section.tsx   -> Paginated project showcase
│   ├── search-command.tsx     -> Cmd+K global command palette
│   ├── ui/                    -> React 19 primitives & Sonner toasts
│   └── terminal/              -> Interactive CLI emulator
├── content/projects/*.md      -> Markdown case studies
├── lib/
│   ├── data/projects.json     -> Canonical project metadata array
│   └── i18n/                  -> Bilingual localization context
└── public/projects/*.svg      -> 16:9 vector preview cards
```

---

## 2. Integration with `@ruivalente99/bibliotheca`

The application directly imports shared design tokens and primitives from Bibliotheca:
- `Kbd`: Keyboard keycap rendering for search command shortcuts.
- `generateProjectPreviewSvg`: Programmatic vector generation for project cards.
- Core tokens: Color scales and border radii aligning with the central design system.
