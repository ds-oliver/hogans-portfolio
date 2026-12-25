# Marlen Solutions Site Rebuild

Converting `hogans-portfolio` from a personal portfolio into the firm site for Marlen Solutions LLC. Rewire in place. Do not fork, do not start a new repo.

Audience is public agency procurement staff and enterprise data leads. The anchor client is a public port authority. Do not name it without its written approval.

---

## 1. Starting state (history)

The repo as it was before the rebuild. Kept for reference; all of it has been dealt with.

These were verified findings from the repo at commit `96b6de0`, not assumptions.

### 1.1 The site is not live

Vercel reports Invalid Configuration on both `hoganmarhoefer.com` and `www.hoganmarhoefer.com`. Only `hogans-portfolio.vercel.app` has a valid config. Analytics reads zero visitors. There is no traffic to preserve and no cutover window to manage.

### 1.2 Tailwind v4 is not loading the config

`package.json` installs Tailwind v4 with `@tailwindcss/postcss`. `globals.css` uses `@import "tailwindcss"`. But `tailwind.config.js` is a v3-style `module.exports` file, which v4 does not auto-load.

Consequence: every custom color class silently resolves to nothing. `bg-charcoal-100`, `bg-charcoal-200`, `text-charcoal-800`, `text-charcoal-900`, `text-saffron-800`, `text-saffron-900`, `bg-charcoal-300`, `bg-charcoal-400`, `border-charcoal-600`, `text-persian_green`, `text-burnt_sienna`. Only inline `style={{ color: 'var(--...)' }}` is working.

Fix by defining the palette in CSS with v4's `@theme` block and deleting `tailwind.config.js`. Do not add an `@config` directive to keep the old file; the palette is being replaced wholesale anyway.

**Verification:** after the fix, run `npm run build` and grep the emitted CSS in `out/_next/static/css/` for a hex value from the new palette. If it is absent, the classes are still not compiling.

### 1.3 Zero-byte assets referenced from markup

| File | Size | Referenced by |
|---|---|---|
| `public/resume.pdf` | 0 bytes | `About.tsx` download button, `NavigationCards.tsx` |
| `public/profile-placeholder.jpg` | 0 bytes | OpenGraph and Twitter card metadata in `layout.tsx` |
| `public/fonts/F1Black.ttf` | 0 bytes | `.font-f1` class in `globals.css`, used across section headings |

`.font-f1` is falling back to Arial Black. F1 Black is also Formula One's licensed corporate typeface and is not licensable for commercial use. Delete the font file, the `@font-face` rule, the `.font-f1` class, and every `font-f1` usage.

### 1.4 Fabricated data

`src/components/ui/PerformanceMetrics.tsx` renders a panel headed "Portfolio Analytics" and "Real-time performance and engagement metrics," containing a "Live Engagement Metrics" area chart. All values are hardcoded and then mutated every 5 seconds with `Math.random()`. Visitor counts, engagement scores, page load times, and Lighthouse-style scores are all invented.

Delete the component and its section wrapper in `page.tsx`.

### 1.5 Placeholder links

- `Footer.tsx`: `https://github.com/yourusername`, `https://linkedin.com/in/yourusername`
- `About.tsx`: `https://www.linkedin.com/in/your-profile`
- `Projects.tsx`: `demoLink: "https://example.com/demo"` on all three entries

### 1.6 Contradictory skill data

Three sources disagree:

- `SkillGrid.tsx` rates 0-10: Snowflake 7, Airflow 7, dbt 5, Spark 5, Databricks absent
- `Skills.tsx` rates 0-100: Snowflake 90, Databricks 85, Spark 80, dbt 80
- `About.tsx` prose claims the day-to-day centers on Snowflake, Databricks, dbt, and Airflow

Actual production depth is SQL (Oracle and SQL Server), Python, dimensional modeling, and validation and reconciliation work. Both components currently render on the same page. `Skills.tsx` is deleted; `SkillGrid.tsx` is retargeted per section 5.

### 1.7 Dead structure

- `Navigation.tsx` links to `#contact`; no Contact section exists
- `Footer.tsx` is written but never imported into `page.tsx`
- `ThemeToggle.tsx` exists but is never rendered
- `ThemeProvider` defaults to `light`, but `:root`, the `prefers-color-scheme: dark` block, and `[data-theme="dark"]` all define identical dark values. Light mode does not exist.
- `console.log` statements remain in `ThemeProvider.tsx`

Site is dark-only. Delete `ThemeProvider`, `ThemeToggle`, the `useTheme` hook, and the duplicate theme blocks in `globals.css`.

### 1.8 Unused dependencies

`three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`, and `date-fns` are installed and never imported. `@headlessui/react` is installed and never imported. Remove all six.

`@vercel/analytics` and `@vercel/speed-insights` come out as part of the hosting move.

`recharts` stays only if the radar chart survives. `framer-motion` and `@heroicons/react` stay.

---

## 2. Hosting and domains

Move from Vercel to Cloudflare Pages.

**Why:** the Vercel project sits on the Hobby plan, which Vercel restricts to personal non-commercial use. A consultancy marketing site is commercial, so staying means Pro at $20/mo. The build is already a pure static export with no server functions, so Pages is a direct port, and `marlensolutions.com` is already on Cloudflare DNS. One vendor, no monthly fee.

*Hogan should verify the Hobby plan terms against Vercel's current policy before decommissioning.*

### Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | `/` |
| `NODE_VERSION` env var | `20` |

The `functions/` directory at repo root is compiled to Workers automatically and coexists with the static `out` directory.

### Domains

- `marlensolutions.com` and `www.marlensolutions.com` serve the site. `www` redirects to apex.
- `hoganmarhoefer.com` and `www.hoganmarhoefer.com` get a Cloudflare Redirect Rule, 301 to `https://marlensolutions.com`. Keep the registration.
- Remove both domains from the Vercel project once Pages is serving.

### Metadata cleanup

`layout.tsx` and `public/sitemap.xml` and `public/robots.txt` all hardcode `hoganmarhoefer.com`. Update every occurrence to `marlensolutions.com`. The `google-site-verification` token in `layout.tsx` belongs to the old property; remove it and re-verify the new domain in Search Console if wanted.

---

## 3. Brand tokens

Authoritative. Do not add colors, do not substitute fonts.

```css
@theme {
  /* Marlen ramp */
  --color-layer-1: #DCE7F0;
  --color-layer-1-stroke: #C3D4E3;
  --color-layer-2: #6E9DC4;
  --color-layer-3: #1C4468;
  --color-tile: #1A2B3C;

  /* Page background and lines */
  --color-deep: #0B141D;
  --color-surface-line: #24384B;

  /* Text */
  --color-ink: #DCE7F0;
  --color-ink-muted: #9FB4C7;
  --color-ink-dim: #6E8298;

  --font-sans: var(--font-sora);
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
}
```

`--color-deep`, `--color-surface-line`, `--color-ink-muted`, and `--color-ink-dim` are derived working values, not part of the canonical brand ramp. The five canonical values are Layer 1, its stroke, Layer 2, Layer 3, and the dark tile.

### Typeface

Sora, from Google Fonts, weights 400 and 600 only. Load via `next/font/google` in `layout.tsx`:

```ts
import { Sora } from "next/font/google";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-sora",
  display: "swap",
});
```

Remove Poppins and Inter. Wordmark convention: "Marlen" in 600, "Solutions" in 400. That weight contrast is fixed and applies anywhere the firm name appears as a lockup.

---

## 4. Design

One page made of square blocks, in `src/components/home/`. Styles are in `home.module.css`.

- Square corners, 2px borders, `--color-deep` background. No gradients, shadows, or rounded cards.
- Sora for reading, the monospace stack for technical details.
- The Invert button swaps the palette: near-black on pale blue. The mark keeps its dark tile when inverted.
- Headings are plain labels. No pitch one-liners.

## 5. Page structure

1. **Source to target.** Scattered blocks on the left, the same blocks in order on the right. Removing one updates a sent and landed count and gives its target position. Target blocks start as outlines, so the picture reads even if the animation never runs. The header is about the work: no personal name or photo here. The photo sits in Contact.
2. **Work.** Construction bid analytics for a public port authority. Do not name the client without its written approval. No client data, code, mappings, screenshots, or measured figures. Dollar amounts must be hypothetical and labeled as such.
3. **Other areas.** What the same method can do for other kinds of data. Written as possibilities, not results.
4. **AI-Assisted Integration Development.** The traced workflow, its first use, and its controls. Wording is Hogan's.
5. **Services.**
6. **Tools.** One block per tool. Solid is production use, outlined is working knowledge. Never a score.
7. **Diagrams.** From `src/content/diagrams/`, filtered by practice area.
8. **GitHub.** The build-time snapshot, then live data from `functions/api/github.ts`.
9. **Contact.** Form, direct details, and firm facts: registry number, coverage, invoicing.
10. **Footer.** The standard line and a privacy link.

**No rate figure. Anywhere.**

---

## 7. Contact form

Static export means no Next.js API routes. Use a Cloudflare Pages Function.

### Architecture

- `functions/api/contact.ts`, Pages Function, POST only
- Delivery via Resend to `hogan@marlensolutions.com`
- Bot protection via Cloudflare Turnstile, verified server-side

### Fields

Name, email, organization, message. All required except organization. Client-side validation plus server-side validation; never trust the client.

### Sending domain

Verify `send.marlensolutions.com` in Resend, not the apex.

**This matters.** The apex already carries Google Workspace MX, SPF, DKIM, and DMARC that are configured and passing. Adding a second sending source to the apex SPF record risks breaking that. Using a subdomain keeps the Resend DKIM and SPF records scoped to `send.marlensolutions.com` and leaves the apex untouched.

Do not enable Cloudflare Email Routing on `marlensolutions.com`; it writes competing MX records.

### Environment variables

Set in Cloudflare Pages project settings, both Production and Preview:

- `RESEND_API_KEY`
- `TURNSTILE_SECRET_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (public, safe to expose)

Never commit any of these. Add `.dev.vars` to `.gitignore` for local testing.

### Behavior

- Success: inline confirmation, form clears. No redirect.
- Failure: inline error with the direct email address as a fallback so a broken form never costs a lead.
- Rate limit at the Cloudflare level rather than in the function.

### Also render directly

Below the form: `hogan@marlensolutions.com`, `503-267-5947`, `Portland, Oregon`. Some buyers will not use a form, and AP departments verifying a vendor want a mailto they can check against the invoice.
