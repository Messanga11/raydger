# Raydger — Project Instructions

## Overview
Marketing landing page for Raydger, an Adobe extension that bridges design tools (Illustrator, Figma, Photoshop) with After Effects.

## Tech Stack
- **Framework**: Next.js 16 (App Router, Turbopack)
- **UI Library**: shadcn/ui v4 + Base UI (`@base-ui/react`)
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm
- **Language**: TypeScript (strict mode)

## Architecture (.newproj)
This is a new project from scratch following the `.newproj` architecture defined in the global CLAUDE.md.

### Key Directories
- `src/design-system/` — Custom design tokens, components, and icons. **Never modify** files in `src/components/ui/` (shadcn-generated). All custom UI goes here.
- `src/features/landing/components/` — Landing page sections (Navbar, Hero, HowItWorks, etc.)
- `src/components/ui/` — shadcn/ui generated components. **DO NOT EDIT** these files directly.
- `src/lib/utils.ts` — Shared utility (cn function from shadcn)

### Design System Rules
1. **Never modify shadcn UI** — The `src/components/ui/` directory contains shadcn-generated components. Do not edit them.
2. **All custom components** go in `src/design-system/components/`
3. **Design tokens** are in `src/design-system/tokens/` and `src/app/globals.css`
4. **Icons** live in `src/design-system/icons/`

## Design Tokens
- **Background**: `#040404`
- **Surface**: `#161616`
- **Primary (Green)**: `#00C617`
- **Primary Dark**: `#002905`
- **Purple**: `#5A1EE6`
- **Text Primary**: `#FFFFFF`
- **Text Secondary**: `#DCDCDC`
- **Text Muted**: `#989898`
- **Text Dimmed**: `#656565`
- **Surface Border**: `#323232`
- **Card Border**: `#464646`

## Fonts
- **Headings**: Special Gothic Expanded One (local, `/fonts/`)
- **Body**: Satoshi (local, `/fonts/`)
- **Mono/Names**: DM Sans (Google Fonts via next/font)

## Tailwind Custom Utilities
- `font-heading` — Special Gothic Expanded One
- `font-satoshi` — Satoshi
- `font-dm-sans` — DM Sans

## Conventions
- Use Tailwind utility classes for styling
- Use `cn()` from `@/lib/utils` for conditional classnames
- Follow kebab-case for file/folder names
- Each section of the landing page is a separate component in `src/features/landing/components/`
- Desktop-first design with responsive breakpoints (md, sm)

## Commands
- `pnpm dev` — Start development server
- `pnpm build` — Production build
- `pnpm lint` — ESLint check
