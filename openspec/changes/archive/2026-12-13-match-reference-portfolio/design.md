# Design

## Context

See `proposal.md` for motivation. The existing implementation added a dark theme, but it is visually unreliable because it retained the previous markup and stylesheet assumptions, used weak approximate proportions, and did not compare layout geometry against the reference at matching viewport sizes.

The correction will treat the reference as the visual baseline: capture its desktop and mobile geometry, rebuild the presentation around those measurements, and retain existing Bhagyashree content and behavior.

## Goals / Non-Goals

**Goals:**

- Match the reference's palette, header, hero, portrait, name, role, location, quote, numbered headings, section spacing, cards, footer, and responsive stacking.
- Preserve every existing Bhagyashree text value and destination link exactly.
- Verify the result through screenshots and DOM measurements at 375px, 768px, 1024px, 1440px, and 1920px widths.
- Keep the implementation accessible and reduced-motion compatible.

**Non-Goals:**

- An “inspired” or loosely similar visual style.
- Copying the reference owner's identity, text, claims, employers, photos, or external accounts.
- Changing the content architecture or adding APIs, CMS behavior, or new portfolio sections.

## Decisions

- **Capture and measure first:** Inspect the reference at representative mobile and desktop widths, then derive viewport geometry, header size, portrait diameter, name scale, line breaks, section widths, and spacing before editing implementation.
- **Rebuild the presentation when needed:** Retain the existing Vite structure and section IDs, but replace conflicting markup or reset CSS rather than layering patches over the previous inaccurate presentation.
- **Match the mobile hero order:** Render the portrait before the hero copy and constrain it to a circular, non-distorted frame with a stable width and cyan border.
- **Use an exact local color and type system:** Set the deep navy, stellar details, cyan, and text colors directly, and use a geometric sans-serif stack that closely matches the reference. Add a local or imported font only if viewport comparison shows the fallback is materially different.
- **Pin the header geometry:** Place the owner monogram top-left and menu top-right, with explicit mobile and desktop dimensions and no overlap.
- **Verify by screenshots and DOM measurements:** Compare the local page to reference screenshots and check overflow, image dimensions, header placement, hero placement, and section widths before marking visual work complete.

## Risks / Trade-offs

- **The reference and local app use different portrait and name lengths** → Use CSS clamps and breakpoints for resilient wrapping, preserving `Bhagyashree Barde` as two or three lines rather than forcing reference text.
- **Starfield gradients can reduce text contrast** → Keep a deep navy base and content-safe overlays, and verify text contrast and readability.
- **A small set of existing images limits gallery fidelity** → Retain the existing gallery behavior and crop, rather than inventing additional photos.
- **External font availability differs across devices** → Use a carefully scoped system/geometric fallback stack and test on the target viewport rather than relying on a webfont as an implementation requirement.

## Migration Plan

1. Update presentation styles and any necessary semantic markup without changing existing copy values.
2. Validate desktop and mobile screenshots against the reference for theme, hero composition, spacing, and navigation.
3. Run unit tests, TypeScript/build checks, and a production preview.
4. Roll back is limited to restoring the previous CSS and markup because no content or data migration is involved.

## Open Questions

- None. The reference URL and existing local content are sufficient to define the visual update scope.
