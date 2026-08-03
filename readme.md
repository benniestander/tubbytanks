# Tubby Tanks Design System

Tubby Tanks sells and rents industrial water storage tanks, fronted by a friendly cartoon mascot (a smiling blue water tank giving a thumbs-up). The brand pairs an industrial, trustworthy product with a playful, approachable tone — "Modern-Tactile": clean high-contrast layouts, soft rounded geometry, vibrant color accents, subtle glassmorphism.

**Sources provided:** `uploads/DESIGN.md` (full token spec + written brand/style guidelines), `uploads/ChatGPT Image Jul 17, 2026, 08_29_07 PM.png` (horizontal logo lockup), `uploads/WhatsApp Image 2026-07-17 at 15.30.44.jpeg` (circular badge logo). No codebase or Figma file was attached — this system is built directly from the brand guidelines doc and logo art, so components and the UI kit are an original construction consistent with those guidelines, not a copy of an existing product.

## Content Fundamentals

- **Voice:** friendly, confident, plain-spoken. Short sentences, active voice. Headlines are punchy ("Water tanks that just work."); body copy explains the practical benefit, not the spec sheet.
- **You-focused:** copy addresses the customer directly ("Get a Quote", "Rent a tank, skip the hassle") rather than talking about the company in third person.
- **Casing:** sentence case for headings and buttons (not Title Case, not ALL CAPS) — except `label-caps` eyebrow tags, which are intentionally uppercase with wide tracking as a design accent.
- **No emoji** in copy — approachability comes from the mascot illustration and rounded shapes, not emoji.
- **Trust language:** warranty, delivery speed and support are called out explicitly and often ("10 Year Warranty", "Same-Week Delivery", "24/7 Support") — reliability claims are a core part of the tone.
- **Sales vs. Rental:** the same friendly voice serves both; rental copy leans slightly more into flexibility/convenience language ("skip the hassle") vs. sales' durability framing ("built to last").

## Visual Foundations

- **Color:** driven by Tubby Blue (`#0057c3`), a saturated brand blue for identity/active states/iconography. Sun Yellow (`#fdc73a`) is reserved strictly for primary CTAs and top highlights — never used decoratively. Deep Navy (`#0B4F9E`/`#0D1B2E` ink) grounds footers and headings. Sky Blue tints (`surface`/`surface-container-low`) replace plain white backgrounds throughout.
- **Type:** Fredoka (rounded display) for all headings, set with tight (-0.02em) letter-spacing for a bubbly-but-structured feel; Inter for body copy, labels and buttons, keeping the technical/professional side legible.
- **Spacing:** 4px base unit; 24px grid gutters; generous 96px vertical section rhythm; negative margins (-40 to -80px) let trust strips and product imagery overlap section boundaries for a layered feel.
- **Backgrounds:** soft sky-blue tints rather than pure white; organic SVG "wave" separators break up section boxiness (see Brand → Waves card); no repeating textures or photo patterns.
- **Shape:** fully rounded — no sharp corners anywhere. Buttons/chips are true pills (999px). Cards use 16px radius, major containers 24px, inputs a minimum 10px.
- **Elevation:** tonal layering + colored glows, not grey drop-shadows. Primary CTAs get a "Sun Glow" (yellow-tinted shadow). Floating cards (trust strips) get large ultra-soft navy-tinted shadows. Hover = lift -4px + larger shadow spread.
- **Glass:** nav bar and drawers use 10px backdrop-blur over ~90% opacity white.
- **Hover/press states:** hover = lift + shadow growth (cards), or background darken (solid buttons); no color-only ghost-button hover defined beyond this — kept subtle. No dedicated "press/shrink" spec was given; treat press as a slight opacity/scale-down at implementation time if needed.
- **Imagery vibe:** none was supplied beyond the mascot illustration — the mascot (bright, saturated blue, clean cel-shaded cartoon style) is the primary visual asset; no photography direction was given.
- **Borders:** thin 1px `#DCEBFA` hairlines on product cards, shifting to Tubby Blue on hover.

## Iconography

No icon source (SVG set, icon font, or codebase) was attached. Iconography is substituted with **Lucide** (stroke-style, matches the brand's clean rounded-line aesthetic) loaded from CDN (`unpkg.com/lucide-static`) — flagged here as a substitution; swap in the real icon set if one exists. No emoji or unicode-glyph icons are used. The mascot illustration itself is the one bespoke brand asset and should be used sparingly as a hero/trust element, not as an icon.

## Assets

- `assets/logo-horizontal.png` — full horizontal lockup (mascot + wordmark + wave), for nav/footer.
- `assets/logo-badge.jpeg` — circular badge version of the mascot + wordmark, for social/favicon-style use.

No other illustrations, background photography, or icon sets were provided.

## Index

- `styles.css` — root stylesheet, imports all tokens/fonts below.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`, `shadows.css`, `fonts.css` (Fredoka + Inter via Google Fonts CDN — exact match, no substitution needed).
- `guidelines/` — foundation specimen cards: colors (primary, neutral, semantic), type (display, body), spacing scale, radius scale, elevation, wave separator, logo marks.
- `components/forms/` — Button, IconButton, Input, Select, Checkbox, Switch.
- `components/feedback/` — Badge, Tag, Toast, Tooltip.
- `components/overlay/` — Dialog.
- `components/navigation/` — Tabs.
- `components/core/` — Card.
- `ui_kits/website/` — marketing site recreation (Nav, Hero, TrustStrip, WhyUsCard, Footer, `index.html` interactive Sales/Rental catalog demo).
- `SKILL.md` — Claude Code-compatible skill wrapper.

### Intentional additions
No source defined a component inventory (brand-guidelines-only build), so a standard primitive set was authored sized to what the guidelines describe (buttons, cards, badges/tags, the Sales/Rental switch, forms, dialog, tabs). Toast/Tooltip/Tabs aren't explicitly described in DESIGN.md but are common enough utility needs that they were added as a reasonable default set.

## Caveats & ask

- **No codebase or Figma was attached** — everything here (components, UI kit) is an original construction from the written brand guidelines + logo art, not a recreation of an existing product. If Tubby Tanks has a live site or app, attach it (repo or Figma link) so the UI kit can be a true recreation instead.
- **Icons are a CDN substitution** (Lucide) — no icon set was provided.
- **Fonts load from Google Fonts CDN** rather than local files — both Fredoka and Inter are freely available there as exact matches, so no substitution was needed, but flag if you'd prefer self-hosted font files.
- **Please review the marketing UI kit** (`ui_kits/website/index.html`) — since it's invented rather than copied, tell me what's off (layout, copy, product lineup) and I'll iterate.
