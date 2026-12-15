# Soft white restyle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle rser.me in the approved "Soft white" direction, with no change to structure, content or tracking.

**Architecture:** A pure presentation change. Colour tokens live in the daisyUI themes in `src/styles/global.css`. The backdrop lives in `src/layouts/Base.astro`. Pill, profile, heading and social styling are Tailwind classes on the block components. Shared pill classes go in one `@utility` so `Link.astro` and `DialogPill.astro` can't drift apart.

**Tech Stack:** Astro 7, Tailwind CSS 4, daisyUI 5, bun.

**Spec:** `docs/superpowers/specs/2026-12-15-soft-white-design.md`

## Global Constraints

- Use bun only (`bun run …`, `bunx …`), never npm or pnpm.
- Don't touch `seed/seed.json`, the schema, block order, `PageBlocks.astro` logic, dialog open/close script, or any `data-track-label` / `data-open-dialog` / `aria-*` attribute.
- Keep the full-round pill shape, the left round thumbnail and the centred title.
- Primary is blue-600 (`oklch(54.6% 0.245 262.881)`) in light mode. Dark mode keeps a lighter blue (blue-400) for contrast.
- Keep visible `focus-visible` outlines on every interactive element.
- No test framework exists. Verification is `bun run typecheck` (0 errors), `bun run build` (Complete!) and screenshots from `bun run dev`.

## Review Focus

- A long link title with a thumbnail *and* a badge: the title must stay centred and not run under the thumbnail or badge. Check the "Try the PLAUD NotePin!" + `$159` row at 375px width.
- A link without a thumbnail: the arrow must still sit right, and the title must stay centred, not shifted.
- Dark mode: the pill edge must be visible against the page and text contrast must stay readable. Check by screenshot with `prefers-color-scheme: dark`.
- Keyboard focus: tabbing through pills and socials shows a visible ring in both themes.
- An open dialog (About, Get In Touch) in both themes: the title colour, close button and form fields must all stay readable.

---

### Task 1: Theme tokens and backdrop

**Files:**
- Modify: `src/styles/global.css` (theme blocks, new `@utility pill`)
- Modify: `src/layouts/Base.astro` (remove the `clouds` array and the decorative backdrop div)

**Interfaces:**
- Produces: the Tailwind utility class `pill`: full-round shape, `min-h-14`, flex-centred, relative, white surface (`bg-base-100`), layered soft shadow, no border, a hover lift of `-translate-y-px` with a deeper shadow, `transition`, and the focus-visible primary outline. In dark mode it uses a 1px `ring` (white at about 8%) instead of the shadow. Tasks 2 and 3 use it.
- Produces: the body background, a white page with a radial blue glow at the top (light: about blue-50/indigo-50 at top, fading to white by 55%; dark: slate-950 with a faint blue glow).

- [ ] **Step 1:** In the light theme, set `--color-base-200` to white or near-white and `--color-primary` to blue-600. In the dark theme, set `--color-base-100` to slate-900, `--color-base-200` to slate-950 and keep the blue-400 primary. Update the "linktree-astro" comment to describe Soft white.
- [ ] **Step 2:** Add `@utility pill { … }` per the Interfaces block above. Shadow values are the builder's choice, within the mockup's feel (`0 1px 2px rgb(15 23 42/.06), 0 4px 14px rgb(15 23 42/.06)` matched it).
- [ ] **Step 3:** In `Base.astro`, delete the `clouds` const and the whole `aria-hidden` backdrop div. Add the glow on `body` (a CSS class in `global.css` is fine). `main` keeps its classes.
- [ ] **Step 4:** Run `bun run typecheck && bun run build`. Expected: 0 errors, then "Complete!".
- [ ] **Step 5:** Commit: `git commit -m "Soft white: theme tokens, pill utility, drop bubble backdrop"`

### Task 2: Pills (links and dialog triggers)

**Files:**
- Modify: `src/components/blocks/Link.astro`
- Modify: `src/components/DialogPill.astro` (trigger plus modal-box/title styling)

**Interfaces:**
- Consumes: the `pill` utility from Task 1.

- [ ] **Step 1:** In `Link.astro`, replace the anchor's border, shadow and hover classes with `pill`. Keep `mb-4`, the padding (`px-14 py-4`) and all attributes. Thumbnail: keep its position, size `size-10`, round.
- [ ] **Step 2:** Add a right-side arrow span (`aria-hidden="true"`, absolute `right-5`, muted `text-base-content/30`), shown only when there is no badge: `↗` when `external`, `→` otherwise. The badge keeps its spot and its daisyUI `badge-soft badge-primary` classes.
- [ ] **Step 3:** In `DialogPill.astro`, give the trigger the same treatment: `pill`, the `→` arrow, and the existing mail icon and thumbnail unchanged. On the modal, give `modal-box` a soft shadow and keep `text-primary` on the title.
- [ ] **Step 4:** Run `bun run typecheck && bun run build`. Expected: 0 errors, then "Complete!".
- [ ] **Step 5:** Commit: `git commit -m "Soft white: shadowed pills with arrows"`

### Task 3: Profile, headings, socials

**Files:**
- Modify: `src/components/blocks/Profile.astro`
- Modify: `src/components/blocks/Heading.astro`
- Modify: `src/components/blocks/Socials.astro`

- [ ] **Step 1:** Profile: in both image branches, replace `border-2 border-primary/25 shadow-sm` with a 4px white ring (`ring-4 ring-base-100`) and a soft blue shadow (for example `shadow-[0_8px_24px_color-mix(in_oklab,var(--color-primary)_18%,transparent)]`). Name: `font-bold tracking-tight`. Bio stays `text-base-content/70` (it reads as slate on the new tokens).
- [ ] **Step 2:** Heading: add `text-center`, change to `text-sm font-semibold`, keep `text-primary` and the existing margins.
- [ ] **Step 3:** Socials: change the icon size to `size-5`, use hover `opacity-70` instead of the colour change, and add a `focus-visible` outline.
- [ ] **Step 4:** Run `bun run typecheck && bun run build`. Expected: 0 errors, then "Complete!".
- [ ] **Step 5:** Commit: `git commit -m "Soft white: profile, headings, socials"`

### Task 4: Visual verification

- [ ] **Step 1:** Start `bun run dev` (in the background) and wait for the server to be ready on :4321.
- [ ] **Step 2:** With playwright-cli, take screenshots of `/` at 375×812 and 1280×900, in light and dark colour schemes, plus `/#about` and `/#contact` (dialogs open) in light and dark. Save them to the scratchpad.
- [ ] **Step 3:** Check each Review Focus line against the screenshots, and tab through the page once to confirm the focus rings. Fix anything that fails, in the task's file, and re-shoot.
- [ ] **Step 4:** Show the screenshots to the owner for sign-off before any push. Deploy only on their word (a push to `main` deploys).
