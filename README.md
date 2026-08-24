# CanPath B2C Website

CanPath is positioned as Canada’s newcomer intelligence infrastructure: one connected journey across immigration progress, documents, settlement services, opportunity and belonging.

This repository contains CanPath's newcomer-facing B2C website. The existing
CanPath B2B/institutional website is a separate project and is not replaced by
this codebase.

## Run locally

1. Install Node.js 22.13 or newer.
2. Run `npm ci`.
3. Run `npm run dev`.
4. Open the local address shown in the terminal.

## Production verification

- `npm run lint`
- `npm run build`

## Deployment

The project is configured as a standard Next.js application for deployment to
the separate `canpath-b2c` Vercel project.

## Key files

- `app/page.tsx` — complete homepage content and structure
- `app/globals.css` — responsive design system and layout
- `app/layout.tsx` — search metadata and document shell
- `public/canpath-hero-family.jpg` — production hero artwork

## Implementation notes

- The current deliverable is a complete responsive marketing website and functional front-end foundation.
- Calls to action currently use `partnerships@canpath.ca` as a placeholder. Confirm the production email and domain before launch.
- No personal information is collected by this front end.
- The CanPath MVP, authentication, case tracking, document storage, AI assistant, partner routing and analytics should be integrated as separate application services.
- CanPath must not be described as providing legal advice. Official government sources and qualified immigration professionals remain authoritative.

## Approved visual direction

Welcome Forward:

- Deep teal `#0B3D3A`
- Ink `#122B2A`
- Sky blue `#72BFE6`
- Pale sky `#DDF2FA`
- Maple coral `#E97863`
- Warm cream `#FFF8EC`

Prepared for Saksham Sharma, CTO — updated August 24, 2026.
Deployment: Vercel production.
