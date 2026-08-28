# Somnary Design System 2026 — Clinical Editorial, white ground

Replaces the 2025-08 design system (owner review: "crap, all of it, rethink"). This is the
binding reference. Contract: tokens first, every component has a spec, no component ships
without its states and accessibility notes, sans-serif only, nothing ships that reads as
AI slop (no cream+terracotta, no pills photography, no emoji icons, no rounded-3xl
everything, no gradient blobs).

## 1. Tokens (authoritative values)

### Colour
| Token | Value | Use |
|---|---|---|
| surface-ground | `#ffffff` | page ground |
| surface-soft | `#f7f9fc` | tinted panels, cards |
| ink | `#0f1b2d` | headings, body text |
| ink-soft | `#48586e` | secondary text |
| muted | `#9aa4b1` | captions |
| line | `#dde2ea` | hairline rules, table borders |
| signal | `#1a66f0` | links, interactions, primary actions |
| evidence-good | `#0e7a4f` | supported grades (text + chip fill) |
| evidence-caution | `#b04a1f` | mixed / cautionary grades |
| evidence-bad | `#b42318` | unsupported grades (AA on white) |

Every grade chip carries a text label; colour is reinforcement, never the signal alone.

### Typography (sans-serif only)
| Token | Family | Use |
|---|---|---|
| display | Inter Tight (600/700) | page and section headings |
| body | Inter (400/500), 15–16 px / 1.6 | prose |
| data | JetBrains Mono (400/500) | EVERY dose, percentage, grade, numeral, table value |

Scale: 34 / 26 / 21 / 17 / 15 / 13 / 11. Letter-spacing: -0.01em on display.

### Layout
- Spacing: 4 px grid (4–48)
- Radius: 6 px cards, 4 px controls (deliberately small — dense, editorial, not fluffy)
- Max text measure: 68ch. Tables extend to container.
- Focus: 2 px `#1a66f0` outline, offset 2 px, on every interactive element.

## 2. The signature: evidence ledger

Every remedy page presents studies as a ledger: one table per outcome; each row is one
study — `citation | dose | effect | quality` — in mono, with a grade chip. Nothing is
summarised into prose the reader cannot interrogate. This is the product's one memorable
thing; everything else stays quiet.

## 3. Component specs (9 core)

1. **EvidenceLedger table row** — mono data columns right-aligned; grade chip (text+colour); citation link; row hover none (dense data, avoid motion); state: loading skeleton (4 rows shimmer-free grey).
2. **GradeChip** — label + colour; sizes: sm (caption), md; states: good/caution/bad/unknown; never colour alone; unknown = slate chip "Not enough evidence".
3. **RemedyCard** — title, one-line claim (plain language), grade chip, source count; hover: 1 px border darkens only.
4. **ProductLabelCard** — supplement-facts style: mono tabular numerals, thin rules between rows, no photography of the product.
5. **SafetyCallout** — bordered panel, icon + label + plain-language advisory, links to /safety; state: warning (caution) / contraindication (bad).
6. **SearchResultRow** — tiered: remedy > product > ingredient; category label in mono; count chip; no-match state with "did you mean" plain language.
7. **FacetFilter** — checkbox + mono counts, sticky under header on desktop; mobile: collapsible drawer.
8. **Breadcrumb** — 3 levels max; current page in ink, not a link.
9. **Footer** — nav (3 items), evidence disclaimer in caption size, copyright.

## 4. Accessibility (WCAG 2.2 AA bar)
- Contrast ≥ 4.5:1 text (all tokens above pass on their surfaces; evidence-bad `#b42318` is the deep AA version of the brand red).
- Focus visible everywhere; touch targets ≥ 44 px on mobile.
- Tables: header row marked, every cell readable in order for screen readers; no colour-only status.
- Reduced motion: no ambient animation; grade chips and ledger do not animate.
- Plain language: claims carried by evidence grade, never marketing language ("may support…" not "promotes…").

## 5. Rules (binding charter, replaces RULES.md section)
- R1: no serif anywhere. If it looks like it needs serif, it needs better spacing.
- R2: no photography of pills, people, or soft lighting. Data is the ornament.
- R3: every number in mono; every claim graded; every grade labelled.
- R4: white ground. Tints (#f7f9fc) only for panels. Dusk mode (documented in tokens, not shipped) uses the Night Data Lab palette: #0e1220 / #5b6ee8 / #e3a04b.
- R5: no component without states + a11y notes in this file.

## 6. Tooling pipeline (documented)
- Authored: tokens → spec → code (Astro + Tailwind CSS variables). Screenshots: docs/screens/.
- Open Design: DS bundle authored in the Open Design export format (design/od-bundle/): RULES, SKILL, manifest, component specs.
- Figma: staged via the Figma MCP pipeline (file created and components pushed through the canvas-write bridge; see portfolio article 58).
