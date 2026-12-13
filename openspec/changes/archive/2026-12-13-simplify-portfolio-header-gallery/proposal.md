# Proposal

## Why

The portfolio currently includes a standalone gallery and duplicate calls to action in the hero, which add unnecessary navigation and visual noise. This change focuses the page on the owner's identity, portrait, and core portfolio sections.

## What Changes

- Remove the Gallery section and its gallery image/grid markup.
- Remove the Gallery entry from primary navigation and active-section tracking.
- Renumber the Contact section from `08` to `07` after Gallery is removed.
- Remove the "View Projects" and "Email me" links from the hero action area.
- Keep the locally hosted portrait in the hero and preserve the existing name, role, location, and quote content.

## Capabilities

### New Capabilities

- None.

### Modified Capabilities

- `portfolio-navigation`: Navigation no longer exposes or tracks a Gallery section.
- `portfolio-presentation`: The portfolio is presented without a gallery section or hero call-to-action buttons, while retaining the portrait-led hero.

## Impact

- Affected source: `src/main.ts`, `src/reference.css`, and portfolio tests.
- Gallery-related styles may be removed or left unused, but no new dependency or API is required.
- Existing About through Interests sections and Contact remain available; Contact follows Interests in both visual and numbered navigation order.
