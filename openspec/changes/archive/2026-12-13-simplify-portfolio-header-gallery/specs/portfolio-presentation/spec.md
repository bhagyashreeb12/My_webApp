# Spec Delta

## MODIFIED Requirements

### Requirement: Portfolio presents a focused owner portrait
The portfolio SHALL use a locally hosted head-and-shoulders portrait of the owner as the hero image without full-height imagery or unrelated images.

#### Scenario: Visitor views the hero portrait
- **WHEN** the hero loads
- **THEN** the portrait displays a focused crop of Bhagyashree's face and upper torso
- **AND** the image includes descriptive alternative text

### Requirement: Portfolio preserves exact reference section proportions
The portfolio SHALL present each remaining major section with the reference's numbered heading pattern, content widths, vertical spacing, and desktop-to-mobile stacking behavior.

#### Scenario: Visitor scrolls through portfolio sections
- **WHEN** a numbered section enters the viewport
- **THEN** the heading, numeric prefix, section width, and surrounding spacing match the reference composition at that viewport size
- **AND** the experience, projects, skills, education, interests, and contact sections retain consistent visual rhythm

### Requirement: Portfolio matches the reference visual system
The portfolio SHALL reproduce the reference's deep navy stellar background, cyan and teal accents, circular initials mark, portrait-led hero, oversized name treatment, and numbered editorial section rhythm using Bhagyashree's existing text.

#### Scenario: Visitor opens the portfolio on a desktop viewport
- **WHEN** the viewport is at least 1024 pixels wide
- **THEN** the header, hero, portrait, name, role, location, quote, numbered headings, cards, and dividers visually align with the reference layout at the same viewport size
- **AND** the implementation does not display a gallery section or hero call-to-action buttons

#### Scenario: Visitor enables reduced motion
- **WHEN** the operating system requests reduced motion
- **THEN** decorative stars, role transitions, and smooth scroll effects remain static or are substantially reduced
