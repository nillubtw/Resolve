# Contributing to Resolve

Resolve is part of FOSSSoC-S1. Contributions should stay focused, preserve the local-first design, and include relevant tests.

## Development setup

1. Install Node.js 22.12 or newer in a supported release line and npm.
2. Run npm ci.
3. Install the Playwright browser once with npx playwright install chromium.
4. Start the app with npm run dev.

## Checks

Before opening a pull request, run:

    npm run lint
    npm run typecheck
    npm test
    npm run test:e2e
    npm run build

Describe the behavior changed and checks performed. Include screenshots when they help explain a UI change.

## Project conventions

- Keep persisted records and Dexie access in src/data.
- Keep shared types and pure calculations in src/domain.
- Group screen and workflow code by feature under src/features.
- Use explicit TypeScript types and retain strict checking.
- Keep habit check-ins separate from resolution progress.
- Use local YYYY-MM-DD strings for check-in days.
- Add tests when changing calculations, persistence rules, or user workflows.
- Do not add a backend, authentication, analytics, paid APIs, or sample records without discussing scope with maintainers.
- Review the GitHub Issues tab for known bugs and contribution tasks. For new features or improvements, open an issue for maintainer review before starting broad work.

## Pull requests

Link the relevant issue, summarize the change, and list manual or automated checks. Keep pull requests focused; do not include unrelated formatting or generated build output.
