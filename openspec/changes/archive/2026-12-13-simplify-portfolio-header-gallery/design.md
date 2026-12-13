# Design

## Context

The portfolio is a static Vite/TypeScript single page. Section markup and navigation data are centralized in `src/main.ts`, while visual behavior is centralized in `src/reference.css`. The current hero includes two action links, and the Gallery section is represented in both the navigation array and page markup.

See `proposal.md` for the motivation and external behavior changes.

## Goals / Non-Goals

**Goals:**
- Remove Gallery from the rendered page and primary navigation.
- Remove both hero action links while retaining the portrait, identity copy, and quote.
- Renumber Contact consistently to follow Interests as section `07`.
- Keep the existing responsive, dark-theme, keyboard-accessible behavior unchanged outside this simplification.
- Add test coverage for the removed content and retained portrait hero.

**Non-Goals:**
- Redesigning the header, replacing the portrait, or changing other section content.
- Adding new imagery or a replacement gallery.
- Changing contact destinations or the fixed navigation behavior.

## Decisions

- **Remove Gallery at the source markup and navigation data.** The Gallery is a static section, so it should be deleted from `src/main.ts` rather than hidden with CSS. Navigation is also generated from `navItems`; Gallery will be removed there so it cannot remain reachable or observed.
- **Remove the hero action container rather than hiding it individually.** The request removes both visible buttons. Removing the entire `.hero-actions` markup avoids empty layout spacing and unused action links. The CSS classes can remain only if shared elsewhere; unused Gallery and hero-action rules should be cleaned up to keep the stylesheet accurate.
- **Keep Contact numbering explicit.** The Contact heading and navigation label will use `07` and `id="contact"`; ordering remains interests, then contact.
- **Update tests as behavioral assertions.** Tests should verify Gallery and its nav entry are absent, both hero action labels are absent, and the portrait plus existing numbered sections remain present.

## Risks / Trade-offs

- **[Risk] Removing Gallery leaves stale CSS or tests.** → Mitigation: remove or revise Gallery-specific selectors and update the portfolio test suite so stale implementation assumptions are caught.
- **[Risk] Renumbering Contact to 07 may leave an old 08 label or Gallery route in content.** → Mitigation: perform a focused search across source and tests for `gallery`, `08`, `View Projects`, and `Email me` before verification.
- **[Risk] CSS-only cleanup could alter unrelated section spacing.** → Mitigation: limit edits to Gallery-specific rules and hero-action rules, while preserving the existing hero and remaining section layout.

## Migration Plan

No runtime migration or deployment special handling is required. Apply the source and test updates, run checks and tests, and rebuild the Vite app. Rollback is a source revert of the change.
