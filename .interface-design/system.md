# Design System

A reusable design system for an operations dashboard that monitors work and the resources that perform it. Measurements use CSS pixels. Apply the destination project's palette, typefaces, and terminology.

## Direction

- Help operators see which work needs attention, find a specific run, and check resource availability at a glance.
- Use a full-width layout with compact controls and enough room to scan long titles and wrapped metadata.
- Keep the page title prominent. In each card, lead with a status icon and text badge, then the record name and supporting metadata.
- Use tonal surface differences and thin borders to establish depth. Keep routine records visually quiet and use a 4px leading-edge stripe for statuses that need emphasis.

## Tokens

### Surface and status roles

| Role | Use |
| --- | --- |
| Canvas | Page background |
| Surface | Cards and menus |
| Subtle fill | Inactive controls, tags, and loading placeholders |
| Interactive fill | Hovered, focused, and selected controls |
| Outline | Cards, controls, and dividers |
| Primary text | Titles and active labels |
| Secondary text | Metadata, placeholders, and inactive labels |
| Focus | Visible keyboard focus |
| Status | Icons, badge accents, and card stripes |

Use the destination theme to supply these roles. Map recurring status cues consistently across the cards, filters, and badges. Pair color with a recognizable icon and a text label. Reserve the stripe for records worth a second look:

| Records | Striped | Standard border |
| --- | --- | --- |
| Runs | Failed, running, queued, waiting, unknown | Succeeded, cancelled, skipped |
| Resources | Active, offline | Idle |

### Themes

- Offer light and dark themes. Follow the system setting until the person chooses, then remember the choice. Apply it before first paint.
- Put the toggle opposite the page title, showing the theme it switches to.
- Components use role tokens only, never literal colours.

### Colour

Colours come from Primer Primitives (`@primer/primitives`), light and dark themes.

| Role or status | Primer token |
| --- | --- |
| Canvas | Light `bgColor-muted`, dark `bgColor-default` |
| Surface | Light `bgColor-default`, dark `bgColor-muted` |
| Subtle fill, interactive fill | `bgColor-neutral-muted`, `control-bgColor-active` |
| Outline, focus | `borderColor-default`, `borderColor-accent-emphasis` |
| Primary and secondary text | `fgColor-default`, `fgColor-muted` |
| Succeeded, active | `fgColor-success` |
| Failed | `fgColor-danger` |
| Running, idle | `fgColor-accent` |
| Queued | `fgColor-attention` |
| Waiting | `fgColor-done` |
| Cancelled, skipped, unknown, offline | `fgColor-neutral` |

Badge fills use the matching `bgColor-*-muted` token.

### Spacing and shape

- Use 32px page padding and 32px between major sections. Use 24px grid gaps and card insets, 16px between toolbar groups and card content groups, and 8px between related controls or between an icon and its label.
- Use a 6px gap between wrapping metadata tags and between stacked metadata rows.
- Use 12px radii on cards, 8px on menu panels, 6px on badges and menu items, and 4px on metadata tags. Use pill shapes for the view switch, filters, and search.

### Typography

Use a heavy display face for the page title (Arial Black, falling back to Arial), the system sans for body text, and the system monospace for identifiers.

| Role | Size / line height | Weight | Treatment |
| --- | --- | --- | --- |
| Page title | 30 / 36px | 900 | Display text |
| Run title | 20 / 28px | 700 | Up to two lines |
| Resource name | 18 / 28px | 700 | Monospace identifier |
| Status badge | 14 / 20px | 600 | Short text label |
| View and filter label | 14 / 20px | 500 | Sentence case |
| Supporting label and desktop search | 14 / 20px | 400 | Body text |
| Search below 768px | 16 / 24px | 400 | Body text |
| Timestamp, identifier, and tag | 12 / 16px | 400 | Monospace |
| Filter count | 12 / 16px | 500 | Tabular numerals |
| Scope tag and avatar initial | 10px | 400 | Compact label |
| Empty-state message | 20 / 28px | 400 | Centered |

Left-align record titles and labels. Keep normal letter spacing and preserve the casing of technical identifiers.

## Patterns

### Header and toolbar

- Stack the page title, view switch, toolbar, and results. Place the current view's relative update time below the title, prefixed by an 8px dot that turns to the failure colour when a refresh fails.
- Put a segmented switch at the leading edge. Use a 1px outline, 4px container padding, and 4px between segments. Use 36px-high buttons with 16px horizontal padding and a leading icon. Give the selected view a distinct fill.
- Put status filters first, the scope dropdown next, and search last. Let controls wrap as space narrows. Align search to the trailing edge while it fits on the same row.

### Filters and search

- **Grouped workflow statuses.** Filter by All, Failed, In progress (running, queued, waiting), Succeeded, and Other (cancelled, skipped, unknown), in that order. Cards keep the exact status.
- **Resource statuses.** Filter by All, Idle, Active, and Offline, in that order.
- **Status filters.** Use 36px-high pills with 12px horizontal padding. Show an icon, label, and count. Start with an All option, distinguish the selected pill, and keep zero-count states visible and subdued. A selected pill stays usable even when its count drops to zero. Counts reflect the scope dropdown and search, so each count matches what selecting that pill shows.
- **Scope dropdown.** Use a matching 36px-high pill capped at 220px, with a leading icon and trailing chevron. Start with an all-items option, sort the remaining options, and mark the selected option with a check.
- **Search.** Use a 36px-high input capped at 384px, with a 16px leading search icon and a trailing clear action while populated. Match without regard to case against names and any searchable labels. Combine the query with status and scope. Preserve status and scope selections per view and share the query across views.

### Results and cards

- Use equal-width grid columns with a 24px gap. Start with target minimum widths of 450px for text-heavy run cards and 320px for inventory cards. Use one full-width column when space falls below the corresponding minimum.
- Give each card a 1px outline, 24px insets, and a consistent height within its row. Lead with an 18px status icon and a badge padded 2px vertically and 10px horizontally. Leave 12px after the status row and 16px between body groups.
- **Run card.** Keep an external-link icon opposite the status when the card opens a detail page. Reserve 56px for a title of up to two lines. Stack the primary context label and technical reference below it. The title is the run's commit or pull request title, the context label is the repository and workflow name, and the reference is the branch. Put a 24px circular initial avatar and actor label on the left of the footer, with relative time and a record identifier on the right. Sort by most recent activity.
- **Resource card.** Place a compact scope tag beside the status and reserve 56px for the resource name. Let tags wrap with 6px gaps, then put the grouping label on its own line. Separate the footer with a 1px rule and 12px space above its content. Put activity on the left and platform or identifier metadata on the right. Order resources active, idle, then offline, then by name within each state.
- **Tags.** Use 6px horizontal padding, 2px vertical padding, and a 1px outline. Let tags size to their contents. Make the full text available when a title or identifier is clamped.

### Feedback and motion

- Use subdued card-shaped loading placeholders, starting at 160px high. Center a short empty-state message within the results region, with a minimum height of 400px. Show fetch errors in a compact card with a label and a readable message, above the last good results rather than in place of them. Say whether there is nothing at all or nothing matching the filters.
- Use 150ms transitions for view and filter changes. A linked card can scale to 102% on hover over 200ms. Use motion to indicate work in progress or an active refresh.
