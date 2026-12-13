# Spec Delta

## ADDED Requirements

### Requirement: Existing Bhagyashree copy remains exact during visual replacement
The visual replacement SHALL preserve the owner's existing resume-derived text, punctuation, career facts, links, and labels without paraphrasing or substituting reference-person content.

#### Scenario: The presentation is replaced
- **WHEN** the reference-matched visual system is applied
- **THEN** every existing Bhagyashree name, title, role, employer, project, skill, education, interest, and contact value remains unchanged
- **AND** no reference-person identity or claim appears in the portfolio

### Requirement: Reference-matched hero reorganizes existing identity fields
The portfolio SHALL place the existing owner name, role, location, quote, and actions in the reference's portrait-first mobile and portrait-and-copy desktop hierarchy.

#### Scenario: Visitor opens the mobile or desktop hero
- **WHEN** the hero loads
- **THEN** the eyebrow, name, role emphasis, location, quote, and primary actions use the existing Bhagyashree values
- **AND** their hierarchy and spacing match the reference while no reference-person wording replaces the owner's text
