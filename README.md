# GTV Motor Cambodia

Premium mobile-first QR landing website for the GTV KAIN SUV.

## Features

- Cinematic GTV KAIN landing page
- Mobile-first automotive product storytelling
- Key specs, highlights, gallery, versions and price
- Test drive request form
- Optional Supabase write through server API
- Optional Telegram notification through server API

## Environment Variables

Copy `.env.example` to `.env.local` for local development.

```bash
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TELEGRAM_BOT_TOKEN=
TELEGRAM_CHAT_ID=
```

Do not commit `.env.local`.

## Supabase

Run the migration in `supabase/migrations/001_test_drive_requests.sql` to create
the `test_drive_requests` table.

The public client does not write directly to Supabase. Requests go through
`/api/test-drive` and use the service role key only on the server.

## Images

Current vehicle images are premium placeholders located in `public/gtv`.
Replace them with official GTV KAIN photography before production launch.

## Commands

```bash
npm run dev
npm run lint
npm run build
```
