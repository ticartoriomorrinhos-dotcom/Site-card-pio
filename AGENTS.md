# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## User preferences

- Keep Portuguese spelling and punctuation reviewed. Azeitona sem caroço and torresmo must each appear once in the frios section.
- Preserve the original menu composition and gold/cream palette. Use the separate high-resolution logo asset in the header rather than displaying the logo embedded in the low-resolution reference crop.
- Keep `vercel.json` publishing `dist/client`. The user authorized sending completed corrections directly to GitHub `main` for validation in Vercel.
- Use crisp vector icons for all menu categories, date and location. Every category must have its icon before the title on the left, including churrasco and frios, on desktop and mobile. Preserve gold circular category badges and allow longer titles to wrap without overlapping content.
