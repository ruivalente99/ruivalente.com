<div align="center">

# ruivalente.com

**Personal engineering portfolio and interactive bento dashboard built with Next.js 16, React 19, TypeScript 6, Tailwind CSS v4, and Bun.**

[Live Site](https://www.ruivalente.com) ·
[Terminal Edition](https://www.ruivalente.com/terminal) ·
[Projects](https://www.ruivalente.com/projects) ·
[AGENTS.md](./AGENTS.md) ·
[SEO & AI Guide](./SEO_AI_OPTIMIZATION.md)

[![CI Quality Gates](https://github.com/ruivalente99/ruivalente.com/actions/workflows/ci.yml/badge.svg)](https://github.com/ruivalente99/ruivalente.com/actions/workflows/ci.yml)
![Next.js](https://img.shields.io/badge/Next.js-16.4-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3-149eca?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-1.3-f9f1e1?style=flat-square&logo=bun&logoColor=14151a)
![ESLint](https://img.shields.io/badge/ESLint-10-4b32c3?style=flat-square&logo=eslint&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-WCAG_2.1_AA-2ead33?style=flat-square&logo=playwright&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-64748b?style=flat-square)

</div>

---

## Architecture Overview

Powered by shared UI primitives and design tokens from **`@ruivalente99/bibliotheca`**, the application pairs editorial lowercase minimalism with strict server-side crawlability, React 19 concurrency primitives, and automated multi-theme accessibility verification.

| Pillar | Implementation |
| :--- | :--- |
| **Bento Grid Dashboard** | Responsive 4-column bento grid (`components/bento-grid.tsx`) featuring SSR-hydrated initial data, live GitHub activity strip, paginated 16:9 featured projects (`components/projects-section.tsx`), and toggleable block animations. |
| **SSR Case Studies & SEO** | Static-generated case studies (`app/projects/[slug]/page.tsx`, `app/experience/[slug]/page.tsx`, `app/education/[slug]/page.tsx`) rendered via `markdown-it` with canonical URLs, dynamic `sitemap.ts`, `robots.ts`, JSON-LD structured data, and real `404` handling. |
| **Command Palette & Terminal** | `Cmd/Ctrl+K` command dialog with category filters and a full interactive unix-style terminal emulator (`components/terminal/`) supporting virtual filesystems, `vim`, tab completion, matrix/CRT shaders, and mini-games (`snake`, `tictactoe`, `typing`, `guess`). |
| **10 Signature Themes** | CSS-variable palettes covering `light`, `dark`, `dracula`, `retro`, `forest`, `sunset`, `cyberpunk`, `pink`, `terminal`, and the hidden `dark-side` alternate universe dataset (`lib/data/dark-side/`). |
| **Bilingual i18n (`en` / `pt`)** | Complete English and Portuguese dictionary parity (`lib/i18n/translations.ts`), enforced continuously via recursive unit checks in `tests/i18n.test.ts`. |
| **Contact & Validation** | Accessible React Hook Form + `zod` v4 contact modal backed by `/api/contact` and Resend transactional delivery (with zero-config console fallback in development). |

---

## Featured Projects Catalog

All project previews ship as crisp `1200x675` (`16:9`) vector SVGs in `public/projects/` paired with Markdown case studies in `content/projects/`:

- **Core Platforms & Tooling**: `Bibliotheca`, `PAPYRUS`, `Sappientus`, `Imaguncula`, `Lazy Life`, `CASS`
- **Herdr Ecosystem (Mods & Layouts)**: `Doom Scroll`, `Bomb Run`, `Doomsday Heroes for Herdr`, `Star Wars for Herdr`, `Harry Potter for Herdr`, `Herdr Common`

---

## Tech Stack

- **Framework & Runtime**: Next.js 16.4 (`Turbopack` + `proxy.ts`), React 19.3, TypeScript 6.0, Bun
- **Styling & Animation**: Tailwind CSS v4 (`@tailwindcss/postcss`, `tw-animate-css`), Framer Motion 14, Lucide & Simple Icons
- **Forms, Data & Mail**: React Hook Form 7, Zod 4, TanStack Query 5, Sonner, markdown-it 15, Resend 6
- **Quality & Testing**: ESLint 10 Flat Config, `bun:test`, Playwright, `axe-core` WCAG 2.1 AA, Crawler SEO audit

---

## Development & Verification

```bash
# Install dependencies
bun install

# Start local development server
bun run dev

# Run full quality gate (TypeScript + ESLint 10 + 61 unit/integration tests)
bun run quality

# Build production bundle (Turbopack + SSG)
bun run build

# Run crawler's-eye SEO audit against production server
bun run test:seo

# Run Playwright geometry, interaction, and WCAG 2.1 AA checks across all 10 themes and 3 viewports
bun run test:e2e
```

### Scripts Reference

| Script | Purpose |
| :--- | :--- |
| `bun run dev` | Runs Next.js development server |
| `bun run build` | Creates production build and pre-renders static routes |
| `bun run typecheck` | Validates strict TypeScript with `tsc --noEmit` |
| `bun run lint` | Runs ESLint 10 across the repository (`eslint-config-next`) |
| `bun run test` | Executes all unit, API, i18n, proxy, data, terminal, and SEO regression specs |
| `bun run quality` | Runs `typecheck`, `lint`, and `test` sequentially |
| `bun run test:seo` | Audits HTTP status codes, canonicals, JSON-LD, breadcrumbs, `robots.txt`, and `sitemap.xml` |
| `bun run test:e2e` | Audits Bento row alignment, header controls, Zod form validation, theme switching, and WCAG 2.1 AA compliance |

---

## Canonical Documentation

- [AGENTS.md](./AGENTS.md) — Engineering manual, project addition workflow, and strict git branching policy
- [SEO_AI_OPTIMIZATION.md](./SEO_AI_OPTIMIZATION.md) — Server rendering architecture, metadata rules, and structured data invariants
- [DESIGN.md](./DESIGN.md) — Editorial lowercase visual system, typography tokens, and card geometry
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Component boundaries, API surface, and `@ruivalente99/bibliotheca` integration
- [SOUL.md](./SOUL.md) — Engineering philosophy and product craftsmanship principles

---

<div align="center">
  <sub>ruivalente.com — Engineering craftsmanship and sovereign design.</sub>
</div>
