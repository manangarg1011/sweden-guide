# Your Sweden Guide — landing page POC

A Next.js + TypeScript + Tailwind CSS landing page for a website helping newcomers to Sweden.

## Requirements

- Node.js 20.9+ (prefer current LTS)
- npm
- Cloudflare account for deployment

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Cloudflare Workers deployment

This project includes OpenNext Cloudflare configuration (`open-next.config.ts`, `wrangler.jsonc`).

```bash
npm install
npx wrangler login
npm run preview
npm run deploy
```

Cloudflare may require you to enable a Workers subdomain or select a paid plan depending on your configuration and current platform limits. Verify current compatibility and build requirements against https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/ before deployment.

To connect your GoDaddy domain, add it as a custom domain in the Cloudflare Workers dashboard and follow Cloudflare's DNS instructions. You may need to move DNS management to Cloudflare while keeping GoDaddy as registrar. Do not change existing DNS records until you have checked email and other services.

## Current scope

- Responsive landing page and navigation
- Six topic cards
- Introductory arrival checklist
- Client-side search of three sample guide cards
- No database, real article pages, accounts, subscriptions, payments, or ads yet

## Future phases

- Cloudflare D1 for articles, categories, and users (or Supabase if preferred)
- Cloudflare R2 for images
- Authentication and CMS
- Stripe subscriptions and clearly labelled vendor ads

## Notes

The guide content is illustrative, not verified advice. Add official sources and editorial review before publishing substantive legal or immigration guidance.
