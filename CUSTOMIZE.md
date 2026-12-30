# Customization checklist

This repo is a generic import-store template. Replace every placeholder before showing it as a live brand.

Search for `Store`, `yourdomain.com`, `hello@yourdomain.com`, `0000000000`, `YOUR_`, and `YOUR_PROJECT_REF`.

## Identity

- [ ] Set the site name in CMS defaults (`context/CMSContext.tsx`), `lib/seo.ts`, `public/manifest.json`, and `NEXT_PUBLIC_SITE_NAME`
- [ ] Replace placeholder logos in `public/images/` or run `npm run assets:logo` after editing `scripts/generate-template-assets.mjs`
- [ ] Update colours in `lib/brand.ts`, `tailwind.config.js`, `app/globals.css`, `app/layout.tsx`, and `public/manifest.json`
- [ ] Add phone, WhatsApp, email, and address in CMS / `.env.local` (`NEXT_PUBLIC_CONTACT_*`)
- [ ] Replace invoice bank and MoMo accounts in `lib/bank-details.ts`
- [ ] Replace `yourdomain.com` in `lib/seo.ts`, `.env.local`, auth templates, and deployment env

## Content

- [ ] Review homepage, about, shipping, FAQ, terms, and privacy copy
- [ ] Add real categories and products in admin after Supabase is connected
- [ ] Set China warehouse address, phones, and entry numbers in admin (placeholders are empty on purpose)
- [ ] Replace sample delivery-proof blurbs if that section is used

## Assets

- [ ] `npm run assets:logo` regenerates placeholder logos, favicons, and OG images
- [ ] Swap hero photography if you want brand-specific shots
- [ ] Update `public/llms.txt`, `public/llms-full.txt`, and `public/.well-known/ai.txt`

## Configuration

- [ ] Copy `.env.example` to `.env.local` and fill every value
- [ ] Create a Supabase project and set `NEXT_PUBLIC_SUPABASE_*` plus `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Replace `YOUR_PROJECT_REF` in `package.json` scripts, then run `npm run supabase:migrate`
- [ ] Create an admin user with `npm run create-admin`
- [ ] Configure payment keys, Resend, and `NEXT_PUBLIC_APP_URL`
- [ ] Optional: GA, reCAPTCHA, SMS

## Legal

- [ ] Review `app/(store)/terms/page.tsx` and privacy copy
- [ ] Set governing city (`YOUR_CITY`) in the terms page

## Deployment

- [ ] Set env vars on the host
- [ ] Point the Git remote at your own repository
- [ ] Configure the custom domain
