# Tasks

## 1. Remove Gallery and Hero Actions

- [x] 1.1 Remove Gallery from `navItems` and delete the Gallery section markup, and verify source contains no Gallery navigation or section ID
- [x] 1.2 Remove the hero `.hero-actions` container and both action links, and verify source contains no `View Projects` or `Email me` text
- [x] 1.3 Renumber the Contact section and navigation entry to `07`, and verify no `08` or Gallery entry remains in numbered portfolio content

## 2. Clean Presentation Styles

- [x] 2.1 Remove unused Gallery and hero-action CSS rules that no other section relies on, and verify remaining sections retain responsive layout
- [x] 2.2 Update portfolio tests to assert Gallery and both hero actions are absent while the portrait and remaining numbered sections are present

## 3. Verification

- [x] 3.1 Run the portfolio test suite and verify all tests pass
- [x] 3.2 Run the TypeScript and Vite production build and verify it completes successfully
- [x] 3.3 Inspect the desktop and mobile portfolio in the browser and verify no gallery or hero action buttons remain and no layout overflow is introduced
