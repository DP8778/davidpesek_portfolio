# Rohlik project preview — December 2026

The homepage and project grid use a recording of the actual Lens Rohlik research
page, captured from the local production build of `DP8778/P-2_Lens` at commit
`fd1128fbec8140d06049c497017ab44b2dee6211` on 20 December 2026.
It includes the current graphite header, income flow, revenue/geography,
combined balance/debt/maturity section, and valuation/ownership views.
Financial values and UI content are captured unchanged.

- Video: `rohlik-scroll.mp4`, H.264 / 4:2:0, 1280 × 800, 60 fps, 19.6 seconds,
  silent, MP4 fast-start metadata.
- Poster: `rohlik-poster.webp`, the same opening view at 1280 × 800.
- Scroll positions are rendered separately for every moving frame with a smooth
  acceleration/deceleration curve. Still pauses reuse the same image. This is
  not the old 8 fps recording converted to 60 fps.
- The final scroll returns to the opening view, so looping has no position jump.
- Hover or keyboard focus starts playback; leaving pauses and resets it.
  Reduced-motion preference keeps the static poster.

To regenerate, run the current Lens production server on port 4102 and execute
`node scripts/capture-rohlik-preview.cjs` from this repository. Chromium and
FFmpeg are required. `LENS_CAPTURE_URL`, `CHROMIUM_PATH` and `CHROMIUM_ARGS`
(JSON array) can override the default URL and browser launch settings.
The script creates temporary frames outside the repository and removes them.

The public demo URL returned a 404 for this route when checked; the recording
therefore uses the real local build rather than a screenshot of that error page.
