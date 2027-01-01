# Project memory

## Product intent & audience

- Imported GitHub repo is a personal wedding/engagement invitation website (single static page) featuring: envelope intro animation with video, scratch-card countdown, engagement photo gallery, event photo grid, background music, and venue map.
- Audience appears to be invited guests; site is a one-off celebration page, not a product with accounts.

## Brand personality & voice

- Not yet evaluated in depth; site is treated as a preserved original — tone/design decisions belong to the original author, not to be reinterpreted.

## Visual design & UX direction

- Original design is authoritative: preserve existing layout, envelope animation, gallery, and all functionality exactly. No redesign, template merging, or new features until the owner approves.
- Two event images (`assets/images/sangeet.jpg`, `assets/images/wedding.jpg`) are missing from the repo; broken images in the event grid are expected until real photos are added. Do not substitute placeholders.

## Decisions, constraints & rationale

- Repo was pure HTML/CSS/JS with no `package.json`; Bolt preview failed because there was nothing to launch.
- Added minimal Vite setup (package file + minimal server config) to serve existing files as-is — no build step, no transformation of content.
- Added `type="module"` to the classic self-contained script tag — the only code change, required for Vite to serve/bundle it; no behavior change.
- Production build verified passing cleanly.
- Explicit constraints: no deploy, publish, or paid services; stop for owner approval after preview.
- Missing assets flagged rather than faked, per no-changes directive.

## Open questions & assumptions

- Awaiting owner approval that preview matches the original before any further work.
- Where will the two missing event photos (sangeet, wedding) come from — owner upload or removal from the grid?
- Whether future requests may relax the "no new features" constraint after approval.