# Spec Delta

## ADDED Requirements

### Requirement: Navigation matches the reference header geometry
The portfolio SHALL present a circular owner monogram in the fixed top-left and a compact cyan three-line menu control in the fixed top-right at the reference's mobile and desktop header proportions.

#### Scenario: Visitor views the top of the page
- **WHEN** the hero area is visible
- **THEN** the header displays an owner monogram linked to the top
- **AND** the menu control remains in the matching top-right position without overlapping the monogram or page content

#### Scenario: Visitor activates the menu control
- **WHEN** the menu button is activated
- **THEN** navigation remains available for every numbered portfolio section
- **AND** the control exposes its open or closed state to assistive technology

### Requirement: Active navigation reflects the visible section
The portfolio SHALL indicate the currently visible portfolio section in the navigation state.

#### Scenario: Visitor scrolls to a numbered section
- **WHEN** a section becomes the active viewport section
- **THEN** the matching navigation link receives an active visual state
- **AND** selecting another section updates the active state as that section enters view
