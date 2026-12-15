# PingSync

PingSync is the human-in-the-loop communication layer between developers and autonomous coding agents. This MVP implements the web dashboard and backend boundaries for the core Claude Code → PingSync → Vobiz → developer response workflow.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The dashboard uses realistic in-memory demo data until `SUPABASE_DB_URL` (or `DATABASE_URL`) is configured. It is safe to explore without credentials.

## Connect Supabase

1. Create a separate Supabase project for PingSync.
2. Put its Postgres connection string in `.env.local` as `SUPABASE_DB_URL`.
3. Run `npm run db:migrate`.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to activate email/password and GitHub authentication.
5. Add Vobiz and device bridge secrets from `.env.example`.

## Architecture

- `src/app` — Next.js App Router screens, server actions, and inbound APIs.
- `src/lib/repository.ts` — provider-neutral data access with a demo fallback.
- `src/app/api/desktop/events` — authenticated desktop companion event ingress.
- `src/app/api/vobiz/webhook` — signature-verified telephony webhook ingress.
- `db/migrations` — initial PostgreSQL/Supabase schema with RLS enabled.

Credentials stay server-side. The desktop companion uses outbound connections only and sends supported interaction metadata—not terminal or filesystem access.
