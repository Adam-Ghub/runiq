# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Runiq (https://runiq.me) — a Czech running-guide website: heart-rate zone calculator (Karvonen method), running-shoe picker quiz, contact form. Next.js 16 App Router, React 19, Tailwind CSS v4, TypeScript. No test suite.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` — production build (also the type check)
- `npm run lint` — ESLint (flat config, `eslint-config-next`)

## Architecture

- **Routes use Czech slugs**: `app/tepove-zony` (heart-rate zones), `app/vybaveni` (equipment/shoes), `app/kontakt` (contact). Each `page.tsx` is a server component that exports SEO `metadata` (and often JSON-LD) and renders a client component; route-private pieces live in `_components/` and `_lib/`.
- **Heavy client parts are code-split** with `next/dynamic` (Calculator, Zones, SelectedShoe, Contact, Faq, HeroCarousel). `HeroLazy` renders `HeroStatic` as the loading placeholder until the carousel loads. Keep this pattern — performance (Lighthouse) is a priority.
- **i18n (cs/en) is client-side only**: `LanguageProvider` (`useLang()`, persisted in `localStorage` key `runiq-lang`) plus all strings in `app/lib/translations.ts`, read via `useTranslation(lang)`. URLs and SEO metadata stay Czech; the server always renders `cs`. New UI text goes into both `cs` and `en` in `translations.ts`.
- **Dark mode**: `ThemeProvider` toggles the `.dark` class on `<html>` (key `runiq-theme`); an inline script in `app/layout.tsx` applies it before first paint. Colors are CSS variables in `app/globals.css` mapped to Tailwind tokens in `@theme` (`bg-background`, `bg-foreground`, `text-black`, `text-gray`, `text-blue`) — use these tokens instead of raw colors so both themes work. Note `black`/`gray` are overridden, not Tailwind's defaults.
- **Shoe recommendations** are a static database plus filter logic in `app/vybaveni/_lib/` (`SHOE_DATABASE`, `getRecommendedShoes`).
- **Contact form** POSTs to `app/api/contact/route.ts`, which sends mail via Resend. Requires env vars `RESEND_API_KEY` and `CONTACT_EMAIL` (in `.env.local`).
- **SEO**: global metadata/JSON-LD in `app/layout.tsx`; `app/sitemap.ts` and `app/robots.ts` hardcode the route list — update the sitemap when adding a page. Google Analytics is loaded via `@next/third-parties`.
