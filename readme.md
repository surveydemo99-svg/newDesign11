# auroCX Design System

A living design system for **auroCX** — a customer experience platform for businesses to connect with and manage customers (live chat, tickets, knowledge base, meetings, team management, and an internal AI assistant for agents).

This system was reverse-engineered from the product surfaces built in this project (no external codebase or Figma was attached) — the login page, the agent console (LiveChats / Tickets / Knowledge / Meeting / Teams / History), the AI assistant, and a transactional email — and formalized into reusable tokens + components. **It is built to be consistent with Mantine v9**, since that's the UI framework the real auroCX product uses (see "Mantine alignment" below).

## Sources
- No Figma file, GitHub repo, or existing design system was attached for this project. Foundations below were extracted from the HTML/CSS/JSX prototypes built earlier in this same project (`auroCX Console.html`, `auroCX Login.html`, `auroCX Assistant.html`, etc.) plus the original app screenshots the user shared during that work.
- If a real Mantine theme file (`theme.ts` / `MantineProvider theme={...}`) or Figma library exists, attach it and this system should be reconciled against it — right now the Mantine alignment is a best-effort mapping, not a copy of a real theme object.

## Mantine v9 alignment
The user confirmed the real product is built on **Mantine v9**. This system is authored so it maps 1:1 onto Mantine's CSS-variable contract, not just "Mantine-flavored":

- Colors are defined as **10-shade scales** (`0`–`9`) exactly like Mantine's `theme.colors`, exposed as `--mantine-color-<name>-<0-9>`. Primary is `aurocx` (teal), neutral is `slate`.
- `--mantine-primary-color-*` variables are set so `<MantineProvider theme={{ primaryColor: 'aurocx' }}>` reproduces this palette exactly, shade 6 for light-mode filled, shade 7 for hover — matching Mantine's default `primaryShade` behavior.
- Typography, spacing, radius, and shadow tokens follow Mantine's `xs/sm/md/lg/xl` scale naming (`--mantine-font-size-md`, `--mantine-spacing-md`, `--mantine-radius-md`, `--mantine-shadow-md`, etc.) rather than a custom scale.
- Dark mode follows Mantine's convention of toggling color scheme via `[data-mantine-color-scheme="dark"]` on a root element (Mantine sets this via `MantineProvider defaultColorScheme` / `useMantineColorScheme`).
- Components in `components/` are cosmetic recreations sized and shaped to line up with Mantine defaults (e.g. `Button` height 36/42/48 for sm/md/lg matching Mantine's control height scale; `Badge` pill radius; `Input` border/focus-ring behavior matching Mantine's `focusRing`). They are plain-React + CSS (no `@mantine/core` dependency) so they drop into any HTML prototype, but every numeric value is chosen to match what the equivalent Mantine v9 component renders at default theme settings — so designs built here should look like true screenshots of the real Mantine-based app, not an approximation.
- If/when the real Mantine theme object is available, replace the raw values in `tokens/colors.css` with the actual configured swatches — right now shade 6/7 (teal) are original design choices from the earlier prototype work, not pulled from a real theme file.

## Content fundamentals
- **Voice:** direct, calm, operational — copy reads like a colleague briefing another colleague, not marketing copy. "Ticket #130 was auto-created because all agents were offline" rather than "Oops! Looks like nobody's home 👋".
- **Second person for the product speaking to the agent** ("Ask me to draft a reply…"), **third person / neutral for records** (ticket subjects, history log lines: "Ava Thompson left the meeting").
- **No emoji** anywhere in product copy, ticket data, or the assistant's replies. The only decorative glyph is the ✦ spark icon used as the assistant's visual mark — never as inline text emoji.
- Numbers and statuses are stated plainly: "41d 5h 39m", "Open", "High" — no forced enthusiasm, no exclamation points.
- Empty states are short and task-oriented: "No recordings — Recordings from this meeting will appear here." Never invented filler content.
- Assistant disclaimers are plain and compliance-flavored: "auroCX Assistant can make mistakes. Verify important information before sending to customers."

## Visual foundations
- **Color:** one teal primary scale (`aurocx`) + one neutral slate scale, both authored in OKLCH for consistent perceived lightness across shades. Status colors (open/orange, ok/green, warn/yellow, danger/red, info/blue) are separate semantic scales, never reused for brand accents. Avatar initials use a rotating set of 6 muted, desaturated tints (hashed from name) so people always render the same color, never the harsh primary-hue avatars common in default UI kits.
- **Type:** Sora (600–800 weight) for all headings/display text — geometric, confident, slightly condensed. Plus Jakarta Sans for all UI/body text — humanist, highly legible at small sizes (used down to 11px for meta text). No serif anywhere. Monospace (SF Mono / ui-monospace) only for code blocks and tabular timestamps.
- **Spacing & density:** comfortable but not spacious — list rows ~40–46px tall, card padding 14–22px. Matches Mantine's `md`-heavy default density rather than a loose SaaS-marketing feel.
- **Backgrounds:** flat surfaces, no photography, no full-bleed imagery in the product itself. The one gradient in the whole system is the **nav rail** (dark slate→teal radial glow, used consistently on every screen) and the **login brand panel** (same gradient language, larger). No gradients on buttons, cards, or text.
- **Corners:** consistent radius scale, never mixed within one surface — 9px for controls/inputs, 13–14px for cards, 18–24px for large containers/modals/hero panels. Fully circular only for avatars, dots, and pill badges.
- **Shadows:** very restrained — `xs`/`sm` (near-flat, 1–2px + soft 6–18px spread) for resting cards; `md`/`lg` reserved for floating elements (composer boxes, brand panel accents, meeting recording player). Never a hard drop shadow.
- **Borders:** 1–1.5px hairlines in `--line`/`--line-soft`, used more than shadows to separate content — this is a bordered UI, not a shadow-heavy one.
- **Animation:** subtle and functional only — a translateY(4–12px) entrance nudge on screen/message mount (never combined with opacity, to survive iframe/PDF throttling), a blinking type-cursor for streaming AI replies, a soft pulse on live "recording" indicators. No bounce, no spring overshoot, no decorative looping motion.
- **Hover/press states:** hover = swap to a `-soft` tint background + border color shift to `-line`; primary buttons additionally lift 1px and deepen to shade-7. Press states return to flat (no shrink/scale on buttons — Mantine's default has none either). Cards/list rows never scale on hover.
- **Transparency/blur:** blur only appears on the two brand-gradient panels (glass-morphism chips over the gradient, `backdrop-filter: blur`) — never on flat neutral surfaces or as a general effect.
- **Imagery color vibe:** N/A — no photographic imagery is used in the product; illustration is limited to CSS-drawn gradient blobs and chat-bubble motifs on the login/brand panel only.
- **Cards:** 1.5px border + tiny `xs` shadow + `md`/`lg` radius is the default card recipe everywhere (tickets, work cards, meeting recap cards, table containers) — never border-only-with-colored-left-stripe, never a bare shadow with no border.

## Iconography
- Entirely hand-authored inline SVG, stroke-based (`stroke-width: 1.7–1.9`, round caps/joins), ~24×24 viewBox, no icon font and no third-party icon library referenced. This mirrors a Lucide/Feather-style stroke system.
- No PNG icons, no unicode-character icons. Emoji never used as icons.
- If the real product uses `@tabler/icons-react` (Mantine's own default icon set) or another library, that should replace this hand-drawn set for production consistency — flagging this as the most likely near-term substitution once a real codebase is attached.

## Index
- `styles.css` — root entry point (import list only)
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius-shadows.css`
- `guidelines/` — foundation specimen cards (Colors, Type, Spacing, Radius & Shadow)
- `components/core/` — Button, Badge, Input, Avatar, Tabs, Modal, Select, Menu, Notification (Mantine-consistent primitives)
- `ui_kits/console/` — auroCX agent console screens (LiveChats, Tickets, Knowledge)
- `SKILL.md` — portable skill definition for use in Claude Code / other agent contexts

## Caveats & ask
- **No Mantine theme file or Figma was attached** — the exact teal shade values, spacing scale, and component metrics here are inherited from earlier prototype work in this project, formatted into Mantine's variable contract. If you can attach the real `theme.ts`/`MantineProvider` config (or a Figma library that mirrors it), I'll reconcile every token against the real values.
- **Icons are hand-drawn**, not pulled from Tabler Icons (Mantine's usual default). If the real app uses `@tabler/icons-react`, say so and I'll swap the whole set for consistency.
- Components built so far cover the primitives visible across the console/login/assistant screens (Button, Badge, Input, Avatar, Tabs, Modal, Select, Menu, Notification) — not a full Mantine component audit (no DatePicker, Combobox, etc. yet). Tell me which additional Mantine components your real screens use most and I'll prioritize those next.
