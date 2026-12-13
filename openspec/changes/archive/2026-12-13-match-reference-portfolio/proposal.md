# Proposal

## Why

The current portfolio is visually inconsistent with the reference at `purushottambarde.vercel.app`. Bhagyashree's content must be retained, but the implementation must reproduce the reference's visual composition, proportions, colors, typography, portrait treatment, navigation, spacing, and responsive behavior rather than an approximate inspired style.

## What Changes

- Replace the approximate visual treatment with a measured implementation based on desktop and mobile captures of the reference.
- Match the reference's dark stellar background, cyan accent system, circular owner monogram, three-line menu affordance, portrait-led hero, oversized name treatment, role, location, quote, and action links.
- Match the numbered heading hierarchy, section widths, vertical rhythm, card structure, dividers, and footer behavior across existing sections.
- Keep every current resume-derived Bhagyashree text and URL unchanged; do not copy the reference owner's identity or claims.
- Replace broad visual checks with screenshot-based responsive verification at representative mobile and desktop viewport sizes.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `portfolio-presentation`: Requires measured visual matching of the reference, including palette, portrait geometry, hero proportions, typography, spacing, starfield, and responsive stacking.
- `portfolio-navigation`: Requires reference-matched header placement, monogram, menu control, active state, mobile overlay, and keyboard behavior.
- `portfolio-content`: Requires exact preservation of Bhagyashree's existing copy while reorganizing only presentation and layout.

## Impact

- Primarily affects `src/main.ts`, `src/style.css`, and responsive assets in the existing Vite portfolio.
- May require replacing the current layering or markup approach if it cannot match the reference geometry reliably.
- Requires viewport screenshots and visual comparison, but no backend, API, CMS, or content migration is required.
