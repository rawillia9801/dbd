# DogBreederDocs.online

Premium AI-powered legal-document and contract SaaS foundation for dog breeders, kennel operators, and puppy-placement businesses.

## What Is Included

- Next.js App Router, TypeScript, Tailwind CSS
- Public marketing pages: home, features, pricing, demo/contact, sign in, sign up
- Protected breeder workspace scaffold: dashboard, create document, library, presets, template/state rules, brand defaults, billing, team, settings
- Supabase Auth scaffold with password sign in, sign up, sign out, and callback route
- Multi-tenant Supabase/Postgres migration with organizations, roles, subscriptions, branding, defaults, template engine, generated documents, versions, exports, and future signing/delivery tables
- Modular document-template engine with state overlays, structured answers, optional clause blocks, custom text injection, and live preview
- PDF export and editable HTML export route scaffolds
- Stripe subscription plan scaffolding and feature-limit model

## Local Development

```bash
npm install
npm run dev -- -p 3001
```

Open [http://localhost:3001](http://localhost:3001).

## Verification

```bash
npm run lint
npm run build
```

## Environment

Copy `.env.example` to `.env.local` and fill in Supabase and Stripe values when wiring real auth, tenant creation, storage, and subscription webhooks.

The protected `/app` routes enforce login when `NEXT_PUBLIC_SUPABASE_URL` is configured. Without Supabase env vars, the workspace remains accessible for local UI and builder development.

## Database

Apply `supabase/migrations/001_foundation.sql` to a Supabase project. It includes:

- UUID primary keys and timestamps
- normalized tenant, billing, branding, document, preset, export, and future buyer/signing tables
- row-level security policies for tenant-scoped records
- global seed data for roles, plans, feature limits, document types, and state-rule scaffolding
