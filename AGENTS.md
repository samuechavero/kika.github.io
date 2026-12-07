# Project Guidance

## User Preferences

- Spanish with Argentine voseo (Rescatá, Adoptá, Ayudanos)
- Warm rose pink accent, cream/off-white backgrounds, charcoal text with hand-drawn borders and soft shadows
- WhatsApp green for urgent rescue and contact buttons
- Rounded friendly display headings with clean sans-serif body text
- Empathetic, trustworthy, urgent-when-needed, community-driven tone
- Mobile-first responsive layout with smooth scrolling and subtle micro-interactions

## Accepted Requirements

- Sticky navbar with logo, title, section links and WhatsApp Urgente CTA
- Hero with the specified headline, subheadline, dual CTAs and circular logo visual
- Urgent rescue report form that hands off a formatted summary to WhatsApp
- Filterable adoption grid of 4–6 sample animals with WhatsApp inquiry buttons
- How to Help cards including copyable donation alias and supplies list
- Instagram @kika._rescates community banner
- Footer with logo and contact links plus floating WhatsApp button

## Verified Commands

- **typecheck**: `pnpm typecheck`
- **fix**: `pnpm fix`
- **build**: `pnpm build`

## Learnings

- The sandbox has no outbound network, so remote Unsplash image URLs fail; pet photos were generated locally into src/frontend/public/assets/generated and referenced from src/frontend/src/lib/animals.ts.
- The whole single page lives in src/frontend/src/App.tsx with section components under src/frontend/src/components and shared helpers in src/frontend/src/lib (whatsapp.ts, animals.ts).
- Design tokens, Nunito/DM Sans fonts and the hand-drawn .border-hand/.shadow-soft utilities live in src/frontend/src/index.css; build new sections on them instead of editing index.css.
- The provided logo was copied to src/frontend/public/logo.png and is used in the navbar, hero circular frame and footer.
