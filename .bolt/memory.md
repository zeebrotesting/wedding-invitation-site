# Project memory

## Product intent & audience

- Started as imported personal wedding invitation site (thrinarathpolanki/wedding-invitation-site); repurposed into a personal pre-wedding photo album page — no accounts, no backend, one-off personal page for invited viewers.
- New structure: full-screen envelope intro (one-tap open) → neutral elegant transition card → automatic reveal of first photo → 10-photo scroll story → 3D stack gallery → lightbox.
- No deploy/publish; no Canva, QR code, or live website changes.

## Brand personality & voice

- Elegant, romantic, cinematic; cream/ivory/champagne-gold theme.
- Original "preserve exactly" stance was relaxed by owner for this request: original wedding-specific content (couple names, religious imagery, countdown, scratch card, event grid, venue map, RSVP, music, opening video) intentionally removed.

## Visual design & UX direction

- Envelope flap animation preserved as the entry interaction; replaced opening video with a neutral themed transition card; first album photo fades in automatically (no second button).
- Scroll-linked animations are continuous and reversible: incoming photos fade in, outgoing fade out, subtle cinematic zoom; last photo must fully resolve while pinned (timeline corrected so visibility peaks during the pinned phase).
- 3D photo stack: tap shuffles top card with 3D lift; lightbox (preserved) has prev/next arrows, swipe, keyboard arrows, Escape.
- Exactly 10 replaceable placeholders, mixed portrait/landscape, not cropped; final photo fully accessible.
- Mobile-first: safe-area insets, `svh` units, touch handling for iPhone Safari / Android Chrome; `prefers-reduced-motion` respected.
- Existing compiled utility-style stylesheet contained needed utilities; reused rather than adding frameworks.

## Decisions, constraints & rationale

- Minimal Vite setup (added earlier, no build-step transformation of content) is preserved and still green in production build.
- Album is config-driven: `assets/js/album-config.js` is the single place for photos, names, captions.
- Secondary reference (ttosunahmet/Engagement-Invitation-Website) checked: license permits free personal use/modification without attribution; equivalent effects were implemented independently anyway.
- Removed sangeet.jpg / wedding.jpg references along with the event grid — prior "missing asset" issue resolved by removal.
- Lightweight HTML/CSS/JS only; no new dependencies, no backend/auth/paid services; Cloudflare Pages static-hosting compatible.
- One incident: a file write produced a corrupted index.html; rewritten cleanly — watch for write corruption on large file edits.
- No original personal photographs uploaded; only licensed/original placeholders.

## Open questions & assumptions

- Live-browser behavior not verified (no preview browser in environment): envelope tap, bidirectional fades, stack shuffle, swipe need owner confirmation in preview.
- Awaiting owner approval of album before any further work.
- Owners will supply real photos by editing `album-config.js`; whether caption/name editing support is wanted beyond that is unconfirmed.