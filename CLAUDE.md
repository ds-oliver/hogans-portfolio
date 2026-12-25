# CLAUDE.md

Repo conventions for `hogans-portfolio`, the Marlen Solutions LLC firm site.

## What this repo is

Next.js 15 static export (`output: 'export'`), React 19, Tailwind v4, CSS modules. The marketing site for Marlen Solutions LLC, a one-person data engineering and solutions architecture consultancy in Portland, Oregon.

Full build spec: `docs/MARLEN_SITE_REBUILD.md`. Read it before making changes.

## Working rules

- Branch off `main`. Never commit directly to `main`. Open a PR.
- Run `npm run build` before every commit.
- Complete files over partial edits when a file is being substantially rewritten. Small surgical edits are fine for small changes.
- Delete dead code rather than commenting it out.
- No new dependencies without saying why.

## Branch hygiene

Before starting new work, fetch and confirm main is current. Do not assume a PR merged because a handoff or chat said so. If the work depends on a fix landing first, confirm it is reachable from the base:

    git log --oneline origin/main -- <file>

If it is not there, stop and say so. Do not branch from the wrong base or rebuild something that already exists on another branch.

## Merge verification, always

Never report a PR as merged based on having sent the merge command. After running `gh pr merge`, verify before saying anything landed:

    gh pr view <n> --json state,mergedAt,mergeCommit

state must be MERGED and mergedAt must be non-null. Then confirm the commit is actually reachable from main:

    git merge-base --is-ancestor <sha> origin/main && echo "on main"

Only after both checks pass, report it as merged. If Cloudflare Pages is expected to deploy from this change, also confirm the deployment finished building (`gh pr checks` or the Pages dashboard build log) before saying anything is live on marlensolutions.com.

## Test before merge, on the PR build

Test every change on its Cloudflare Pages preview before merging. Give Hogan the commit-pinned preview URL, not the branch alias. If a change depends on runtime behavior a sandboxed browser can't confirm (animation timing, requestAnimationFrame transitions, anything that needs a real foregrounded tab), say so and ask Hogan for a real-device check before merge. Do not assert that it works.

## Content rules

These are not style preferences. They are correctness constraints for a site that public agency procurement staff will read.

- **No fabricated data.** No simulated metrics, no invented visitor counts, no placeholder statistics rendered as if real. The previous site had a `Math.random()` dashboard labeled "Live Engagement Metrics." Nothing like that ships.
- **No placeholder links.** No `example.com`, no `yourusername`, no `your-profile`. If a real URL is not available, remove the element.
- **No zero-byte assets referenced from markup.** Check file size before wiring an `href` or `src` to it.
- **No self-rated skill scores on tools.** "Kubernetes 5/10" invites a buyer to discount you. Capability and lifecycle coverage only.
- **No rate figures anywhere on the site.**
- **No em dashes in any copy.** Use commas, periods, or a restructured sentence.
- **No pitch one-liners.** Headings are plain labels (Work, Tools, Contact). Describe projects so a general reader can follow, with technical specifics further down.
- **Client work stays general.** Do not name a client without its written approval. No client data, code, mappings, screenshots, or measured figures. Dollar amounts must be hypothetical and labeled as such.
- Plain verbs in body copy. "Built," "reviewed," "found," "checked." Not "leveraged," "spearheaded," "dove into."
- Banned words in copy: leverage (verb), robust, seamless, streamline, unlock, empower, holistic, deep dive.

## Evidence and sourcing standard

Capability, tier, and experience claims come from Hogan directly. When he states he has production experience with something, that settles the tier. Do not require corroboration from project audit files, transcripts, or prior session notes before accepting it or proceeding.

Audit/evidence files in this repo (capability inventories, BRDs, session handoffs) exist to find redaction-safe language for something Hogan has already confirmed, not to verify whether he's telling the truth about his own work. If a claim needs public-facing evidence and none exists in the audits, say so and ask how he wants it worded, but do not block or re-flag a claim he's already made directly.

## Brand

Single source of truth for page tokens is `docs/MARLEN_SITE_REBUILD.md`, section "Brand tokens." Do not invent colors, do not substitute fonts, do not add a second accent hue. The palette is four blues and a near-black. Typeface is Sora, weights 400 and 600 only, with the system monospace stack for technical details.

The page opens with words, no hero graphic. Square blocks appear only where they carry information: one per tool, and the GitHub calendar. Square corners, 2px borders, `#0B141D` background, no gradients or shadows. The Invert button swaps the same palette end for end.

The canonical logo suite lives in `brand/` (SVG masters, PNG exports, `favicon.ico`, Sora TTFs, and the usage sheet). Per `brand/Marlen_Solutions_Logo_Usage_Sheet.pdf`, there are two color ramps, not one:

- **The mark graphic itself, wherever it sits on a dark background** (nav, favicon, icon, OG image): `#DCE7F0` / `#7FA8C9` / `#4A7BAA`.
- **Everything else, meaning body text accents, borders, capability dots, headings, rules, table headers, and chart accents:** `#DCE7F0` / `#6E9DC4` / `#1C4468`, the tokens above.

Don't extend the mark's dark-background ramp to general UI, and don't use the UI ramp on the mark graphic.

## Facts about the business

Use these verbatim. Do not paraphrase the registry number, address, or coverage limits.

- Entity: Marlen Solutions LLC, single-member Oregon LLC
- Oregon Registry No. 258911594
- Address: 1109 SE 72nd Ave, Portland, OR 97215
- Phone: 503-267-5947
- Email: hogan@marlensolutions.com
- Descriptor: "Data Engineering and Solutions Architecting"
- Footer line: `Marlen Solutions LLC | 1109 SE 72nd Ave, Portland, OR 97215 | Oregon Registry No. 258911594`

## Do not touch

- Any DNS record on `marlensolutions.com` related to mail. MX, SPF, DKIM, and DMARC are configured and passing for Google Workspace. Adding a sending domain for the contact form uses a **subdomain** (`send.marlensolutions.com`) precisely so the apex SPF is not modified.
- Do not enable Cloudflare Email Routing on `marlensolutions.com`. It writes competing MX records.
