# GTV Motor 2004 Showroom

English and Khmer mobile-first dealer showroom website for browsing current
vehicles and prices, locating GTV Motor 2004, and requesting test drive
appointments.

## Features

- One-tap English / Khmer language switch
- Dealer-focused GTV Motor 2004 showroom homepage
- Current JETTA VS, KAIN PHEV, REAHU PHEV A8, and REACHSEY 212 lineup
- Current price and option presentation
- Customer-provided vehicle and showroom photography
- Sales callback and showroom appointment journey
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

The current vehicle photos are customer-provided working assets. Final launch
should use the latest client-approved photography and confirmed specifications.

Original working files are preserved in the vehicle asset folders. Selected
web-facing lineup images use semantic filenames in
`public/vehicles/gtv-lineup/`.

## Showroom Contact

- Phone: `096 407 79 64`
- Hours: daily, 8:30 AM–8:00 PM
- Telegram and Facebook links are configured in the showroom homepage
- Location: GTV Motor 2004, Street 2004, Phnom Penh

## Commands

```bash
npm run dev
npm run lint
npm run build
```
