---
name: aurocx-design
description: Use this skill to generate well-branded interfaces and assets for auroCX, a customer experience platform (live chat, tickets, knowledge base, meetings, teams, AI assistant), either for production or throwaway prototypes/mocks. Built to be consistent with Mantine v9 — contains Mantine-shaped color/spacing/radius/shadow tokens, fonts, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

This design system is intentionally shaped to match **Mantine v9**'s CSS-variable contract (`--mantine-color-*`, `--mantine-spacing-*`, `--mantine-radius-*`, `--mantine-shadow-*`, `--mantine-font-*`) so designs produced here look consistent with a real Mantine-based auroCX app. Primary color scale is `aurocx` (teal), neutral scale is `slate`. Dark mode toggles via `[data-mantine-color-scheme="dark"]`.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, read the token files and component prop contracts here to become an expert in designing with this brand, and prefer wiring actual `@mantine/core` components with this theme's values over hand-rolled CSS where the target project already depends on Mantine.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
