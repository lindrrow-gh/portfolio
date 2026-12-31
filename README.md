This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Supabase portfolio data

The work and experience sections query Supabase from Next.js Server Components.
To connect a project:

1. Apply [`supabase/schema.sql`](./supabase/schema.sql) once in an empty Supabase
   project using the SQL Editor. It creates and seeds the `projects`,
   `companies`, `employments`, `employment_clients`, and `positions` tables,
   enables row-level security, and grants public read-only access. Each
   promotion is a position under an employment; agency client assignments have
   their own dates, and client companies carry their own address.
   Projects have no period field and can optionally reference a company.
2. Apply [`supabase/cv-update.sql`](./supabase/cv-update.sql). It adds the
   `highlights` and `url` columns and the December 2026 CV content. It is safe
   to run more than once.
3. Copy `.env.example` to `.env.local` and set `SUPABASE_URL` and
   `SUPABASE_PUBLISHABLE_KEY` from the Supabase project’s Connect panel. Set
   `NEXT_PUBLIC_SITE_URL` to the full public address, with `https://`, so link previews work.
4. Start the app with `npm run dev`.

Database content is cached for an hour, and the fallback for a few minutes. If Supabase is unreachable, or
`cv-update.sql` has not been applied, the site shows the same content from
[`app/data/cv-content.ts`](./app/data/cv-content.ts), so keep the two in step.

The site uses the publishable key with Row Level Security and grants `SELECT`
only to the anonymous role. Do not use a service-role or secret key in this app.
The Supabase data helpers are in [`app/data/portfolio-repository.ts`](./app/data/portfolio-repository.ts);
profile, skills and contact details are in [`app/data/portfolio.ts`](./app/data/portfolio.ts).

The printable résumé is at `/resume` and uses the same content.

## Contact form

The form emails messages to the address in `app/data/portfolio.ts` through
[Resend](https://resend.com). Until `RESEND_API_KEY` is set, visitors are
offered their own email app instead.

1. Sign up at Resend **with that same email address**. Without a verified
   domain, Resend only delivers to the address on the account.
2. Create an API key with sending access.
3. Add it as `RESEND_API_KEY` in `.env.local`, and in the hosting settings.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.
