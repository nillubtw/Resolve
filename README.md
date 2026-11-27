# Resolve

Resolve is a local-first tracker for measurable New Year resolutions and daily habits. Record progress toward goals, keep dated entries, and check off daily habits in one place.

Resolve is currently a contribution-oriented development version and is not intended for production use.

## Features

- Create, edit, archive, restore, and delete resolutions with measurable targets.
- Log dated progress, edit or delete entries, and review entry history.
- Create, edit, archive, restore, and delete daily habits, optionally linked to a resolution.
- Check off or undo a habit once per local calendar day.
- Store application data locally in the browser with IndexedDB.

## Tech stack

- React and TypeScript
- Vite
- React Router
- Dexie and IndexedDB
- Vitest, Testing Library, and Playwright

## Installation and setup

Requirements: Node.js 22.12 or newer in a supported release line, and npm.

    npm ci
    npx playwright install chromium
    npm run dev

Vite prints the local development URL after startup.

## Development and testing commands

    npm run dev          # Start the development server
    npm run lint         # Run ESLint
    npm run typecheck    # Run TypeScript checks
    npm test             # Run unit tests
    npm run test:e2e     # Run Playwright browser tests
    npm run build        # Type-check and create a production build
    npm run preview      # Preview the production build locally

## Project structure

- src/features — dashboard, resolution, and habit screens
- src/domain — shared types, date handling, validation, and progress calculations
- src/data — Dexie database and repository operations
- src/components — shared interface components
- e2e — Playwright workflows
- .github/workflows — CI and GitHub Pages workflow

## Local data and limitations

Resolve stores records in IndexedDB in the current browser profile. Data remains on that device and browser profile; it is not backed up or synchronized to an account or server. Clearing the browser's site data removes it. Habit check-ins use local calendar dates. Use the same browser profile to access the same local data.

## Contributing

Resolve is part of FOSSSoC-S1. See CONTRIBUTING.md for project conventions, setup, and the pull request workflow. Browse the GitHub Issues tab for individual bug descriptions and contribution tasks. Discuss scope in an issue before making broad changes, and include tests for changes to calculations, persistence, or user workflows.

### Known Bugs & Contribution Opportunities

This project is part of FOSSSoC-S1 and contains known and intentionally introduced bugs, logical inconsistencies, UI issues, and areas for improvement. Contributors are encouraged to identify, investigate, and resolve these issues.

Participants can also propose new features and improvements by opening GitHub issues for maintainer review.

See the GitHub Issues tab for individual bug descriptions. Issue descriptions explain the observed behavior; investigate the code and tests before proposing a change.

## License

Resolve is licensed under the MIT License. See LICENSE.
