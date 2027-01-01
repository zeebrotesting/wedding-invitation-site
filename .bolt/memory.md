# Project memory

## Product intent & audience

- Personal pre-wedding photo album page (evolved from imported wedding invitation site); no accounts, backend, or deploy — one-off page for invited viewers.
- Flow: full-screen envelope intro (one-tap open) → automatic reveal of first photo → 10-photo compact scroll story → 3D stack gallery → lightbox.
- No deployment, publishing, Canva, or QR changes; stop for owner approval after each iteration.
- Existing private GitHub repo: `zeebrotesting/memoframe` (migration target). Do not create new repos or alter the GitHub connection.

## Brand personality & voice

- Elegant, romantic, cinematic; cream/ivory/champagne-gold theme.
- Original wedding-specific content (couple names, religious imagery, countdown, scratch card, event grid, venue map, RSVP, music, opening video) intentionally removed with owner's approval.

## Visual design & UX direction

- Envelope flap animation preserved as entry; transition card must be explicitly removed from DOM after reveal (leaving it fixed at full opacity covered the album — prior bug).
- **Layout (V1-R2): compact natural-flow sections replaced the 200svh sticky pin stops.** No sticky pinning, scroll snapping, hijacking, or artificial delays — native scrolling only. Section padding yields ~24px visual photo-to-photo gaps (owner range 16–32px, adjusted for captions).
- Fades: scroll-linked, continuous, reversible, driven by each photo's distance from viewport center so adjacent transitions overlap naturally with no blank screens. Photos reach full sharpness/opacity when centered.
- Cinematic zoom kept subtle (1.00–1.04). Photos keep intrinsic aspect ratio; max usable photo width; no cropping, stretching, or horizontal overflow. Portrait and landscape both verified.
- 3D stack gallery: its CSS classes must be present on the HTML elements — missing classes let stack images expand to page height and paint over the album (root cause of "blurred color blocks"). Tap shuffles with 3D lift; lightbox has arrows, swipe, keyboard, Escape.
- Exactly 10 replaceable placeholders, mixed orientation; first and final photos fully visible and accessible.
- Mobile-first: safe-area insets, `svh` units, iPhone Safari/Android Chrome touch handling, `prefers-reduced-motion` respected. Existing compiled utility stylesheet reused (no frameworks).
- Performance: rAF loop with passive scroll listeners; transform/opacity only, avoid layout thrash and expensive filters.
- Beware smooth-scroll CSS interfering with programmatic scroll in tests; jump directly to offsets for deterministic captures.

## Decisions, constraints & rationale

- Minimal Vite setup preserved; production build green.
- Album config-driven via `assets/js/album-config.js` (photos, names, captions).
- Lightweight HTML/CSS/JS only; no new runtime dependencies; no backend/auth/paid services; Cloudflare Pages compatible.
- Chromium headless available — real rendering tests run at 320×568, 390×844, 402×874, 634×542, 768×1024, 1440×900; numeric opacity checks alone can false-positive, verify with screenshots after intro/transition layers fully clear.
- V1-R2 verified: album height reduced ~11,594px → ~4,202px at 320px width; all 10 photos load, final photo hits opacity 1 centered at every viewport, bidirectional scrolling and no horizontal overflow confirmed.
- **Hybrid V1-R2 accepted by owner; a complete backup ZIP was prepared and delivered (build verified, integrity checked).** Archive includes source, runtime assets, config, package lockfile, README, `.gitignore`, favicon, MIT license; excludes `node_modules`, `dist`, `.env`, `.bolt`, secrets, temp files. `.env`/`.bolt` are always excluded from any export.
- Prior incident: corrupted index.html from a large file write; re-read files on disk after big edits to catch corruption.
- Secondary reference site (ttosunahmet/Engagement-Invitation-Website) license permits personal use/modification; equivalent effects implemented independently anyway.
- Project uses an original MIT license; only licensed/original placeholders; no personal photos uploaded.

## Open questions & assumptions

- Owner approved Hybrid V1-R2 (backup prepared); awaiting owner approval of the ZIP delivery before any migration to `zeebrotesting/memoframe` proceeds.
- Feel of interactions (envelope tap, stack shuffle, swipe) should still be confirmed by owner in live preview.
- Owners supply real photos by editing `album-config.js`; whether caption/name editing support is wanted beyond that is unconfirmed.