# Design Audit and Credibility Refinement: w0033-studio-common

## 1. Scope

This audit reviews the shipped visual system for the Branding agency site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Acid lime and electric cobalt accents, marquee ticker, heavy black rules, and large hover-highlight rows pushed the portfolio towards an experimental poster rather than a studio businesses hire.
- Chunky offset-style controls and dense case grid made case studies harder to scan on mobile and desktop.
- Thumbnail and case imagery lived in busy frames rather than calm neutral presentation slots.

## 3. Revised Art Direction

Refined editorial agency: ink black, warm bone, ember accent, Archivo display weights, Instrument Serif italic, IBM Plex Mono labels, generous whitespace and neutral image frames.

## 4. Changes Applied

- Replaced lime and cobalt with warm bone, ink, and a single ember accent; removed the ticker and heavy rules.
- Rebuilt work index rows and case grids with hairline dividers, soft ambient card shadows, and neutral archive frames for real project imagery.
- Simplified buttons, chips, form controls, and the brief summary panel to calm 8px geometry with clear state hierarchy.
- Fixed mobile work-index grid so titles and metadata stack cleanly at 390px.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.
