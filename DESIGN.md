# Design Brief

## Direction

Warm Handmade Editorial — a friendly illustrated-charity zine on cream paper, rose-pink ink, charcoal hand-drawn borders and sticker-like cards.

## Tone

Playful, empathetic and trustworthy; a crafted scrapbook warmth that earns trust without ever feeling corporate or clinical.

## Differentiation

Every card and button reads like a hand-cut sticker: charcoal 2px borders with slightly irregular radii, soft offset shadows, and scattered paw-print and heart doodles.

## Color Palette

| Token      | OKLCH            | Role                                    |
| ---------- | ---------------- | --------------------------------------- |
| background | 0.985 0.012 78   | Warm cream paper                        |
| foreground | 0.2 0.012 45     | Deep charcoal ink text                  |
| card       | 0.995 0.006 80   | Near-white sticker surfaces             |
| primary    | 0.66 0.19 350    | Rose pink brand / CTAs / highlights     |
| accent     | 0.72 0.17 150    | WhatsApp green for urgent actions       |
| muted      | 0.955 0.012 75   | Soft blush section alternation          |

## Typography

- Display: Nunito — rounded, chunky, friendly headings and hero
- Body: DM Sans — clean, legible paragraphs, labels, UI
- Scale: hero `text-4xl md:text-6xl font-extrabold tracking-tight`, h2 `text-3xl md:text-4xl font-bold`, label `text-sm font-semibold tracking-widest uppercase text-primary`, body `text-base md:text-lg`

## Elevation & Depth

Cream paper base; cards float on soft offset shadows (`shadow-soft`/`shadow-lift`) with charcoal borders; hover lifts cards a few pixels.

## Structural Zones

| Zone    | Background            | Border                       | Notes                                         |
| ------- | --------------------- | ---------------------------- | --------------------------------------------- |
| Header  | cream `bg-card/90`    | charcoal `border-b-2`        | Sticky, rounded, logo + green WhatsApp pill   |
| Content | `bg-background`       | —                            | Alternate `bg-secondary/50` blush sections    |
| Footer  | `bg-foreground` dark  | charcoal top                 | Cream text, logo, contact links, paw accents  |

## Spacing & Rhythm

Generous `py-16 md:py-24` section gaps, `gap-6 md:gap-8` grids, `p-6 md:p-8` card padding, tight `space-y-3` micro-grouping.

## Component Patterns

- Buttons: pill `rounded-full`, rose primary / green accent, charcoal 2px border, hover lift + darker shade
- Cards: `border-hand` charcoal 2px, near-white, `shadow-soft`, hover `shadow-lift`
- Badges: small pill chips, blush bg with primary text; filter chips toggle to solid primary

## Motion

- Entrance: `animate-fade-up` staggered on hero and section reveals, 0.6s ease-out
- Hover: `transition-smooth` lift + shadow on cards and buttons, 0.3s
- Decorative: `animate-float-soft` on logo/hero doodles, `animate-paw-pulse` on accents

## Constraints

- All colors via OKLCH tokens; no raw hex or arbitrary color classes in components
- WhatsApp green reserved for urgent rescue/contact actions only
- Mobile-first; smooth scrolling; no donation progress or admin UI

## Signature Detail

The hand-drawn sticker card system — charcoal 2px organic-radius borders with offset soft shadows and paw-print doodles — makes the rescue brand feel handmade and trustworthy.
