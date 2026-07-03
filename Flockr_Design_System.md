# Flockr Booth Branding — Design System

> **Skill:** `flockr-design`
> Use this skill to generate well-branded interfaces and assets for Flockr (Africa's livestock marketplace platform, by Craft Silicon Payments with Ranch Experts), either for production or throwaway prototypes/mocks/booth materials. Contains brand colors, type, logo assets, and a small UI kit for trade-show booth branding (kiosk, tabletop, QR landing page).
> *User-invocable: yes.*
>
> Read this file, and explore the other available files.
> If creating visual artifacts (booth signage, slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and read the rules here to become an expert in designing with this brand.
> If invoked without other guidance, ask what the user wants to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts *or* production code, depending on the need.

---

## What this is

A design system for **Flockr**, a livestock marketplace platform for Africa built by **Craft Silicon Payments** in partnership with **Ranch Experts** (a women-led livestock knowledge partner). This system was built specifically to brand a **trade-show booth** — a kiosk standee, a tabletop runner, and the QR landing page visitors see after scanning — plus the reusable tokens/components behind them.

Sources used:
- `uploads/Flockr_Product_Brief.pdf` — 8-page product brief (2026 edition): positioning, 12 platform capabilities, trade flow, trust architecture, roadmap.
- `uploads/flockr_brochure_6pages.pdf` — company profile (June 2026): market stats, pricing tiers, geographic footprint, network effects.
- `uploads/*.svg` — the real Flockr logo, supplied by the user: mark-only, horizontal lockup, vertical lockup, and a white (reversed) lockup.
- Referenced but not directly imported: an existing booth QR project at `https://craftsilicon.netlify.app/` (mentioned by the user; the live site returned no readable brand content at fetch time).

There is no existing product UI codebase or Figma file for Flockr — this system was built from the brief, brochure and logo files only. Everything here is original layout/composition; nothing was copied from a third party's branded UI.

## Index

- `styles.css` — root stylesheet, imports all tokens.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`.
- `assets/logo/` — the four supplied logo files, renamed for clarity.
- `guidelines/` — specimen cards for colors, type, spacing, logo usage/clear-space.
- `components/` — `buttons/Button`, `feedback/Badge`, `data/StatCard`, `surfaces/Card`, `qr/QRFrame`.
- `ui_kits/Booth Kiosk/` — kiosk standee + tabletop runner, two directions (A/B toggle in the page).
- `ui_kits/QR Landing Page/` — the mobile page a visitor lands on after scanning, two directions.
- `SKILL.md` — portable skill file for reuse in Claude Code.

## Brand basics

**Name:** Flockr. **Tagline:** "Every animal. Every trade. One ledger." **One-line positioning:** a trusted digital marketplace for Africa's livestock economy — verified identity, verified traders, verified trades.

**Logo:** a custom-drawn mark — two curved horn/ear shapes cradling a vertical drop, inside a solid circle, in the brand brown (`#744214`). It is a drawn logotype, not a live font — never recreate it in text. Four supplied files: mark-only, horizontal lockup, vertical lockup, white (reversed, for dark/photo backgrounds).

**Parent / partners:** built by Craft Silicon Payments (Nairobi fintech), with Ranch Experts (women-led livestock aggregator, Mutamaiyu Farm) as knowledge partner. Both names should appear in institutional/booth contexts ("A Craft Silicon Payments Platform, developed with Ranch Experts").

## Content fundamentals

- **Register:** confident, declarative, short sentences. Brief copy leans aphoristic — "Every animal. Every trade. One ledger." / "Livestock is Africa's largest informal asset class." Brochure copy is slightly more expansive/explanatory but keeps the same short-sentence rhythm.
- **Point of view:** third person about the platform ("Flockr brings the ledger"), second person when addressing a role directly in value props ("See what your animals are worth in your region. Sell to KYC-verified buyers."). Not "we" or "I" heavy — the product is the subject.
- **Numbers do the persuading.** Nearly every section anchors on a stat: 5+ countries, US$210B economy, 90+ data points, 12 modules, county lists, herd-size estimates. Booth and landing-page copy should keep this habit — lead with a number where one exists.
- **Structure:** brief and brochure both use numbered section headers ("01 — THE OPPORTUNITY"), short capability tiles with a one-line description, and named workflow steps ("01 FARMER/HERDER — Register the animal."). Reuse this numbered-step pattern for any "how it works" content.
- **No hype adjectives.** No "revolutionary," "seamless," "game-changing." Trust and specificity substitute for hype — chain of custody, escrow, KYC, movement permits are named explicitly rather than summarized as "secure."
- **Emoji:** the product brief PDF uses none. The company-profile brochure uses emoji as inline section glyphs (🌍 🐄 🔒 💰 🛒 🩺 etc.) in place of icons — this is a brochure-specific device, not brand voice. For booth/system work, prefer real iconography or none; don't scatter emoji into UI copy.
- **Bilingual note:** interface and receipts ship in Swahili & English at launch — leave room for this in any booth signage layout (don't crowd out a translated line).

## Visual foundations

- **Color:** one true brand color — `#744214`, a saturated warm brown, taken directly from the logo. Everything else in `tokens/colors.css` is derived from it in OKLCH (same hue ramp for tints/shades) plus two sparing accent hues: a savanna gold (~85°) for the one highlighted CTA per screen, and a trust green (~160°) reserved for escrow/verified states. A warning/dispute red-orange (~30°) exists only for dispute states. Neutrals are warm-tinted, not pure gray.
- **Type:** the logotype is hand-drawn, not a font — never set brand copy in a font pretending to be the logo. Paired system fonts: **Lora** (serif, warm slab-ish feet, rounded bowls — echoes the logo's rounded horn shapes) for display/headline/stat numbers, **Work Sans** (clean grotesk) for UI, body and labels. No third font.
- **Imagery:** the brief and brochure are text/stat-led with no real photography supplied. Where a booth or landing page calls for a photo (a herder, cattle at market, a phone screen), use a striped monospace-labelled placeholder — never a hand-drawn SVG standing in for a photo. Ask the user for real field photography before final print.
- **Backgrounds:** flat brand-brown or flat white/cream — no gradients, no texture, no bluish-purple AI-slop gradients. Dark brand-brown panels (kiosk hero, footer strips) use `--brand-800/900/950`.
- **Cards/panels:** white surface, 1px warm-neutral border, soft two-layer shadow (`--shadow-card`), 16px radius. No colored left-border accent cards.
- **Corner radii:** 6/10/16px scale (`sm/md/lg`), pill for badges and buttons that need a rounded-full shape.
- **Motion:** none specified by source material — keep any transitions to simple, fast (≤150ms) opacity/color fades. No bounces.
- **Iconography:** no icon system or icon font was supplied. The brochure's emoji-as-icon device should not be treated as the system's icon language. Where a small glyph is needed (module tiles, step numbers), prefer numbered circles or short text pills (as used in the booth kit) over invented icon glyphs.

## Root stylesheet

`styles.css` imports the token files that everything else in the system is built on:

```css
@import url('./tokens/colors.css');
@import url('./tokens/typography.css');
@import url('./tokens/spacing.css');
```

## Booth deliverable notes

Two directions were built for both the kiosk/tabletop and the QR landing page, toggled inside each `index.html`:
- **A · Ledger** — dark brand-brown, gold accent, stat-forward. Leans institutional (banks, regulators, cooperative partners).
- **B · Field** — white/cream ground, photo-forward (placeholders), warmer role-benefit copy. Leans grassroots (farmers, traders).

Real QR codes and field photography are placeholders — swap in the actual destination QR and photography before print/production.

## Caveats / open items

- No real logo mark was invented — the four supplied SVGs are the only mark files used.
- Font pairing (Lora / Work Sans) is a system-fonts substitute; no brand type files were supplied. Flag if Flockr has an official typeface.
- The mentioned existing "booth QR project" (`craftsilicon.netlify.app`) could not be read for reusable content — if it contains QR routing logic or copy you want carried over, share the relevant page/file directly.
- No icon set was supplied; the system intentionally avoids inventing one.
