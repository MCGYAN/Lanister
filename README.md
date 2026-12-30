# Lanister & Co.

China-to-Africa sourcing storefront built with Next.js 15, Supabase, invoice checkout, order tracking, and sourcing requests.

Brand colours, type, and copy follow the Lanister & Co. identity. Contact details and payment accounts are still placeholders until they are published.

## Getting started

```bash
npm install
copy .env.example .env.local
npm run assets:logo
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Without Supabase keys, some live catalog and account features will be empty until you connect a project.

## Customize

See [CUSTOMIZE.md](./CUSTOMIZE.md). Search the repo for `yourdomain.com`, `0000000000`, and `YOUR_`. Contact details still need real values before launch.

## Stack

- Next.js App Router
- Supabase (auth, database, storage)
- Invoice / MoMo / bank checkout
- Resend email
- PWA support
