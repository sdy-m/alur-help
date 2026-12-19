# Alur Help — User Manual & Trust Hub

**Live Site:** [https://help.alur.sdyworks.com](https://help.alur.sdyworks.com) · **Alur App:** [https://alur.sdyworks.com](https://alur.sdyworks.com) · **Privacy Policy:** [https://alur.sdyworks.com/privacy](https://alur.sdyworks.com/privacy)

A calm, cookie-free static user manual, security guide, FAQ, and release changelog for **Alur** — a local-first, cross-platform timeline journal. It also serves as Alur's Play Store Support URL and plain-English trust hub explaining how local-first storage, App Lock, encrypted backups, and end-to-end encrypted Google Drive sync work.

## Engineering Highlights

- **Zero client-side JavaScript:** Ships **0 bytes** of first-party JS (verified in GitHub Actions CI), uses native HTML `<details>` for FAQ accordions, and requires no cookies or tracking banners.
- **Calm, accessible theming:** Built with **Astro 7** custom single-column layouts and **Tailwind CSS v4**, following the OS light / soft-dark preference with self-hosted Latin variable fonts (`@fontsource-variable`).
- **Type-checked content collections:** Guides and release notes live as Markdown in `src/content/` and are validated at build time with **Zod** schemas.
- **Edge-enforced security:** Deployed on **Cloudflare Workers Static Assets** (`wrangler.jsonc`) with strict security headers in `public/_headers` (`script-src 'none'` CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- **Print-ready recovery guides:** Print stylesheets force light tokens and clean page breaks for saving recovery documentation.

## Structure

```text
src/
├── components/   # Header, Footer, GuideCard, Callout, ChangelogItem
├── content/      # Zod-validated Markdown collections (guides/, changelog/)
├── layouts/      # BaseLayout and GuideLayout
├── pages/        # Hub, FAQ, Changelog, 404, and /guides/[slug]
└── styles/       # Tailwind v4 + calm light/soft-dark design tokens
public/           # Icons, OG image, timeline preview, _headers, robots.txt
```

## Local Development

> On Windows PowerShell where script execution policy blocks `npm.ps1`, use `npm.cmd` / `npx.cmd`.

```powershell
npm install
npm run dev     # http://localhost:3000
npm run check   # Astro & TypeScript diagnostics
npm run build   # Production static build -> dist/
```
