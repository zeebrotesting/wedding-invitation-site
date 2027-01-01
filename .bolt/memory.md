# Project memory

## Product intent & audience

- Personal pre-wedding photo album page (evolved from imported wedding invitation site); no accounts, backend, or deploy — one-off page for invited viewers.
- Flow: full-screen envelope intro (one-tap open) → neutral transition card → automatic reveal of first photo → 10-photo scroll story → 3D stack gallery → lightbox.
- No deployment, publishing, Canva, or QR changes.

## Brand personality & voice

- Elegant, romantic, cinematic; cream/ivory/champagne-gold theme.
- Original wedding-specific content (couple names, religious imagery, countdown, scratch card, event grid, venue map, RSVP, music, opening video) intentionally removed with owner's approval.

## Visual design & UX direction

- Envelope flap animation preserved as entry; transition card must be explicitly removed from DOM after reveal (leaving it fixed at full opacity covered the album — prior bug).
- Scroll-linked fades continuous and reversible; sticky pin window with 200svh stops holds at p∈[0.125–0.75] (not the first half) — fade timelines must match, photos fully sharp at intended scroll positions.
- Cinematic zoom kept subtle (1.00–1.04). Photos keep intrinsic aspect ratio; responsive containers with max width/height; no cropping, stretching, or horizontal overflow. Portrait and landscape both verified.
- 3D stack gallery: its CSS classes must be present on the HTML elements — missing classes let stack images expand to page height and paint over the album (root cause of "blurred color blocks"). Tap shuffles with 3D lift; lightbox has arrows, swipe, keyboard, Escape.
- Exactly 10 replaceable placeholders, mixed orientation; first and final photos fully visible.
- Mobile-first: safe-area insets, `svh` units, iPhone Safari/Android Chrome touch handling, `prefers-reduced-motion` respected. Existing compiled utility stylesheet reused (no frameworks).
- Beware smooth-scroll CSS interfering with programmatic scroll in tests; jump directly to offsets for deterministic captures.

## Decisions, constraints & rationale

- Minimal Vite setup preserved; production build green.
- Album config-driven via `assets/js/album-config.js` (photos, names, captions).
- Lightweight HTML/CSS/JS only; no new runtime dependencies (a temporary test driver was added then removed); no backend/auth/paid services; Cloudflare Pages compatible.
- Chromium headless available in environment — real browser rendering tests were run and passed at 320×568, 390×844, 402×874, 634×542, 768×1024, 1440×900; numeric opacity checks alone can false-positive, verify with screenshots after intro/transition layers fully clear.
- Prior incident: corrupted index.html from a large file write; rewritten cleanly — re-read files on disk after big edits to catch corruption.
- Secondary reference site (ttosunahmet/Engagement-Invitation-Website) license permits personal use/modification; equivalent effects implemented independently anyway.
- Only licensed/original placeholders; no personal photos uploaded.

## Open questions & assumptions

- Envelope tap, stack shuffle, and swipe interactions verified via headless tests; owner should still confirm feel in live preview.
- Awaiting owner approval of this fix before further work.
- Owners supply real photos by editing `album-config.js`; whether caption/name editing support is wanted beyond that is unconfirmed.