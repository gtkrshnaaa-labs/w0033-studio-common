# Product Requirements Document: Studio Common Branding Agency

- Repository: `w0033-studio-common`
- Sector: Branding and design agency
- Concept: Independent branding studio with case studies, capability notes, and a project brief builder
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Editorial agency with warm paper, ink black, ember accent, Archivo display, Instrument Serif italic, and IBM Plex Mono labels

## 1. Product Summary
Studio Common is a design stock branding agency site. It presents six case studies with discipline filters, detailed capability notes, a studio profile, and a step-free project brief builder that assembles scope, investment, and timeline into a saved enquiry.

## 2. Goals
- Show six credible case studies filterable by discipline with client, year, and measurable outcomes.
- Explain strategy, identity, packaging, art direction, and digital capabilities in plain agency language.
- Let prospects assemble a project brief with service choices, investment range, and timeline, then submit and persist it locally.
- Deliver an unmistakably editorial agency identity with typographic scale and print-like grid discipline.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Founders, marketing leads, and product teams at growing consumer and technology companies looking for an independent branding partner.

## 5. Brand and Visual Direction
A refined portfolio-led agency system with generous whitespace, hairline rules, soft ambient card shadows, understated 8px controls, and neutral image frames ready for real case photography. Clean index rows and editorial case studies replace the acid-lime poster treatment. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with editorial hero, ticker, selected work rows, capabilities, quote, client roster, and CTA |
| `pages/work.html` | Case-study index with discipline filters and result count |
| `pages/work/<slug>.html` | Six case-study pages with challenge, approach, outcome, metrics, and deliverables |
| `pages/services.html` | Five capability rows, process steps, and engagement notes |
| `pages/studio.html` | Studio manifesto, team, awards ledger, and contact details |
| `pages/brief.html` | Interactive project brief builder with live summary and saved confirmation |

## 7. Key Interactions
- Case-study index with discipline filter buttons, live result count, and empty-safe filtering.
- Six case-study detail pages with challenge, approach, outcome metrics, and deliverables.
- Brief builder with project type chips, service checkboxes, range slider, timeline select, live summary, validation, and localStorage persistence.
- Capability page with numbered service rows, process steps, and engagement notes.
- Studio page with manifesto, team blocks, awards ledger, and contact details.
- Six Three.js branding artifact renders used across hero, work cards, and detail pages.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-studio-common/VERIFICATION.md`.
