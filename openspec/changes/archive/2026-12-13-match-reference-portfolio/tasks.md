# Tasks

## 1. Reference Baseline and Presentation Reset

- [x] 1.1 Capture the reference at 375px, 768px, 1024px, 1440px, and 1920px widths and record header, hero, portrait, name, section, and footer geometry
- [x] 1.2 Replace inaccurate global palette, starfield, and typography overrides with the measured dark navy, cyan, and text system and verify screenshots against the reference
- [x] 1.3 Rebuild or reset conflicting layout CSS and verify it contains no beige, light-theme, or previous generic portfolio presentation rules
- [x] 1.4 Rebuild the hero markup and CSS so the portrait is circular and portrait-first on mobile, then verify the measured desktop and mobile geometry

## 2. Header and Navigation Matching

- [x] 2.1 Match the fixed-height header, BB monogram position and diameter, and cyan three-line menu position to the reference and verify at mobile and desktop widths
- [x] 2.2 Restore the accessible mobile menu with open/close labels, keyboard focus, section links, and no page overlap and verify interaction behavior
- [x] 2.3 Match numbered heading and section spacing across all existing sections and verify active navigation states and scroll targets

## 3. Content and Responsive Layout Matching

- [x] 3.1 Align About and the remaining existing sections to the reference's measured widths and vertical rhythm and verify every Bhagyashree text value is unchanged
- [x] 3.2 Match experience, projects, skills, education, interests, gallery, and contact presentation at desktop and mobile widths and verify no horizontal overflow or distorted media
- [x] 3.3 Preserve every existing destination, portrait asset, alternative text, and footer link and verify they still resolve

## 4. Visual and Regression Verification

- [x] 4.1 Update portfolio tests for exact Bhagyashree copy preservation, reference geometry hooks, navigation labels, and accessibility and verify `npm test` passes
- [x] 4.2 Run `npm run check` and `npm run build` and verify TypeScript and production bundling succeed
- [x] 4.3 Compare desktop and mobile screenshots and DOM measurements against `https://purushottambarde.vercel.app` and verify header, hero, portrait, typography, sections, and overflow match while identity remains Bhagyashree-specific

## Workflow follow-up

- Archive the change after implementation and visual review are complete.
