# rser.me restyle: "Soft white"

Status: approved 2026-12-15

## Intent

Give the link page a more modern, minimal look without changing its structure. The owner wants the blue bubble backdrop (waves and clouds) gone. Content, block order, dialogs and analytics stay exactly as they are.

## Goals

- Remove the wave and cloud backdrop.
- Make the page feel cleaner and more current while staying recognisably rser.me (pills, a touch of blue).
- Keep a matching dark mode.

## Non-goals and anti-goals

- No changes to content, schema, seed, block types, block order or dialog behaviour.
- No change to `data-track-label` attributes or ClickTracking: analytics must keep working.
- Not a rebuild of the components. If the page stops looking like the same page, the restyle has failed.

## Approaches

1. **Paper.** Warm off-white, hairline-bordered rounded rows, no accent colour.
2. **Soft white (picked).** Keeps the pill shape and a hint of blue. Swaps the bubbles for a faint top glow and the blue outlines for soft shadows.
3. **Dark mono.** Near-black, charcoal cards, monospace labels.

The owner picked Soft white from side-by-side mockups. It is the closest to today, so returning visitors still recognise it. Build approach: restyle in place (daisyUI theme tokens in `src/styles/global.css`, backdrop in `src/layouts/Base.astro`, Tailwind classes on the block components). Rebuilding the components was rejected as unnecessary churn.

## Design

- **Backdrop** (`Base.astro`): remove the wave SVG and cloud markup. Page is white with a faint blue radial glow at the top.
- **Pills** (`blocks/Link.astro`, `DialogPill.astro`): no border. White surface with a layered soft shadow. Hover lifts 1px and deepens the shadow (builder's call, approved). Keep the full-round shape, left round thumbnail and centred title. A small right-side arrow: ↗ for external links, → for dialog/internal. A badge, when present, takes the arrow's place.
- **Profile** (`blocks/Profile.astro`): avatar with a white ring and soft blue shadow. Name bolder with tighter tracking; bio in slate.
- **Headings** (`blocks/Heading.astro`): centred, blue-600, semibold.
- **Socials** (`blocks/Socials.astro`): blue-600 icons that fade slightly on hover.
- **Dialogs** (`DialogPill.astro` modal): soft shadow and blue title to match. Form styling follows the theme tokens.
- **Dark mode** (builder's call, approved): near-black slate page with the same faint blue glow; pills are dark slate with a subtle ring instead of a shadow.

## Left to the builder

Exact shadow values, glow colours, spacing and the dark palette, within the mockup's feel. Verify in light and dark, at mobile and desktop widths, with focus rings intact.
