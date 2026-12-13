# Design

## Context

The workspace currently contains only the OpenSpec structure; no application source or framework is established. The portfolio will therefore require project scaffolding and implementation in a subsequent apply step. The reference site establishes the information architecture and visual tone, while Bhagyashree's resume supplies the actual career content.

## Goals / Non-Goals

**Goals:**

- Build a fast, static, responsive single-page portfolio.
- Preserve the reference site's numbered-section rhythm and portrait-led hero.
- Make resume-derived content accurate and easy to scan.
- Include accessible navigation, semantic landmarks, keyboard support, and reduced-motion behavior.
- Keep content maintainable through structured data or typed content objects.

**Non-Goals:**

- Copy Purushottam Barde's identity, phone number, email, social accounts, photos, or project claims.
- Add a CMS, authentication, server APIs, analytics, or form backend in the initial implementation.
- Reproduce copyrighted visual assets or source code exactly; the implementation will follow only the general layout and interaction pattern.

## Decisions

- **Use a lightweight modern static web framework only if scaffolding is needed.** The implementation agent should select the smallest established stack available in the workspace. A React/Vite or equivalent static setup is preferred if no framework exists, because the page is content-focused and does not need server-side state.
- **Use a single-page section architecture.** Hero, About, Experience, Projects, Skills, Education, Interests, Gallery, and Contact will be separate sections with in-page navigation, matching the reference's clear progression.
- **Store portfolio copy in a dedicated content module.** This separates reusable presentation components from text and URLs, and makes later updates straightforward.
- **Use local optimized portrait assets.** The attached image will be converted to a landscape-safe, head-and-shoulders JPG/WebP source; alternate text and fixed aspect-ratio containers will prevent layout shift.
- **Use CSS-based responsive layouts and system fonts.** This avoids unnecessary font and UI dependencies while preserving a premium editorial appearance.
- **Use semantic HTML and native controls.** The mobile menu will be an accessible button/menu pattern rather than custom pointer-only interactions.

## Risks / Trade-offs

- **Resume versions contain conflicting details** → Use the newest clearly named resume, `Bhagyashree_barde_5.4.pdf`, and retain only its verified employers, dates, education, and skills.
- **The reference site uses personal assets and details** → Copy only the public interaction and section structure; every identity-specific value must come from Bhagyashree's resume or the attached photo.
- **No gallery photos beyond the portrait are available** → Ship the portrait in the hero and omit or clearly defer additional gallery items rather than inventing images.
- **The workspace has no existing framework** → Keep dependency and configuration scope minimal, and document the chosen app setup before implementation.
- **Phone and social profile details remain unconfirmed** → Define a contact section using verified email and GitHub when available; omit unverified phone or LinkedIn values.

## Migration Plan

1. Scaffold the static application only after implementation begins.
2. Add structured portfolio content and local media.
3. Build and verify responsive views and accessibility behavior.
4. Deploy as a static project to the chosen hosting platform.

## Open Questions

- No material specification decision remains open. Contact links beyond the resume-derived email and GitHub URL can be added later if confirmed.
