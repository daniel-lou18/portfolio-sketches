# Design system — Portfolio (Geometric Modern)

This document describes the visual language, CSS design tokens, and layout approach for the portfolio site implemented in `index.html` and `portfolio.css`. It is the single reference for extending the site while staying consistent.

---

## 1. Design intent

**Name:** Geometric Modern  

**Qualities:**

- **Contemporary minimal:** Near-neutral surfaces, one strong accent (teal), lots of whitespace.
- **Grid-forward:** Hero uses an interactive dot grid; sections align to a shared max width and gutters.
- **Typography-led hierarchy:** Large, tight headline tracking; small caps labels for wayfinding; readable body copy in muted gray.
- **Restrained motion:** Short color transitions, subtle hover lifts, optional marquee; nothing gratuitous.

**Content:** Primary UI copy is French (`lang="fr"`); structure supports future sections (e.g. `#about`, `#contact`) already linked from the nav.

---

## 2. Token architecture

Tokens live on `:root` in `portfolio.css`. The model is:

1. **Primitives** — Raw palette and numeric scales (`--color-neutral-*`, `--color-teal-rgb`, `--space-*`).
2. **Derived / semantic colors** — Built from primitives (`--color-accent-tint`, `--color-border-subtle`).
3. **Legacy aliases** — Stable names used across many rules (`--black`, `--white`, `--gray-*`, `--accent`, `--accent-light`) pointing at the primitives above.
4. **Component shortcuts** — Shared padding patterns (`--pad-button-*`, `--pad-badge-*`) so buttons and badges stay aligned without a component framework.

**Scoped tokens:** The projects block adds `--project-top-height` on `.projects` for sticky stacking math; it is documented in §7.

**Rule of thumb:** Prefer primitives (`--color-neutral-700`) or semantic tokens (`--color-border-subtle`) for new CSS. Use legacy aliases when matching existing selectors or when the name reads clearly in context (`background: var(--white)`).

---

## 3. Color tokens

### 3.1 Neutrals (primitives)

| Token | Value | Typical use |
|--------|--------|-------------|
| `--color-neutral-950` | `#0d0d0d` | Primary text, filled buttons |
| `--color-neutral-50` | `#fafafa` | Page background, “paper” surfaces |
| `--color-neutral-100` | `#f5f5f5` | Subtle fills (reserved; commented patterns) |
| `--color-neutral-200` | `#ebebeb` | Light borders (reserved) |
| `--color-neutral-300` | `#d4d4d4` | Large numerals, decorative de-emphasis |
| `--color-neutral-500` | `#737373` | Meta labels, caps, secondary emphasis |
| `--color-neutral-700` | `#404040` | Body / UI text on light backgrounds |

### 3.2 Accent (teal)

| Token | Role |
|--------|------|
| `--color-teal-rgb` | `20 184 166` — **single** RGB tuple for alpha math |
| `--color-teal-500` | `rgb(var(--color-teal-rgb))` — solid accent |
| `--color-accent-tint` | Teal at 10% opacity — status pill, geo fills |
| `--color-accent-border` | Teal at 20% — status pill stroke |
| `--color-accent-line-soft` | Teal at 15% — decorative circle strokes |

Hex equivalent of the accent: `#14b8a6`.

### 3.3 Structural colors

| Token | Role |
|--------|------|
| `--color-border-subtle` | `rgb(0 0 0 / 0.05)` — navbar bottom border, horizontal rules, project separators |

### 3.4 Legacy aliases

`--black`, `--white`, `--gray-50` … `--gray-700`, `--accent`, `--accent-light` map to the tokens above. Existing rules rely on these; new code may use either layer consistently.

---

## 4. Typography

**Font:** Space Grotesk (Google Fonts), weights 300–700.  

**Stack:** `--font-main`: `"Space Grotesk", sans-serif`.

### 4.1 Type scale (rem, `html` = 16px)

| Token | Approx. px | Use |
|--------|-------------|-----|
| `--text-xs` | 12 | Eyebrow, labels, status, meta |
| `--text-sm` | 13 | Tech chips, tag lines |
| `--text-base` | 14 | Nav, buttons project descriptions |
| `--text-md` | 15 | Name line in nav |
| `--text-lg` | 18 | Hero subhead (desktop) |

### 4.2 Weights

`--font-regular` (400), `--font-medium` (500), `--font-semibold` (600), `--font-bold` (700).

### 4.3 Line height

| Token | Value | Use |
|--------|--------|-----|
| `--leading-tight` | 0.95 | Headlines, section titles |
| `--leading-body` | 1.5 | `body` default |
| `--leading-relaxed` | 1.7 | Subheads, project copy |

### 4.4 Letter-spacing

| Token | Value | Use |
|--------|--------|-----|
| `--tracking-tight` | -0.01em | Name, tight uppercase titles |
| `--tracking-headline` | -0.04em | Hero / large display |
| `--tracking-caps` | 0.15em | Uppercase labels (eyebrow, tech label, project meta) |

### 4.5 Display sizes (outside the step scale)

These use `clamp()` for fluid type:

- **Hero headline:** `clamp(56px, 8vw, 112px)`; at `≤768px`, fixed `--hero-headline-size-sm` (48px).
- **Hero “outline” line:** `-webkit-text-stroke: 2px`; mobile uses `--text-stroke-outline-sm` (1.5px).
- **Projects section title:** `clamp(36px, 5vw, 64px)`.
- **Project index number:** `clamp(48px, 6vw, 80px)`; mobile 36px.

---

## 5. Spacing scale

4px-based rem scale:

| Token | Rem | px (16px root) |
|--------|-----|----------------|
| `--space-1` | 0.25rem | 4 |
| `--space-2` | 0.5rem | 8 |
| `--space-3` | 0.75rem | 12 |
| `--space-4` | 1rem | 16 |
| `--space-5` | 1.25rem | 20 |
| `--space-6` | 1.5rem | 24 |
| `--space-8` | 2rem | 32 |
| `--space-10` | 2.5rem | 40 |
| `--space-12` | 3rem | 48 |

**Semantic layout**

- `--gutter`: horizontal page inset; default `var(--space-12)`, mobile `var(--space-6)`.
- `--pad-button-y` / `--pad-button-x`: primary/secondary actions and tech items.
- `--pad-badge-y` / `--pad-badge-x`: status chip; mobile badge uses `--pad-badge-y-sm` (6px) with horizontal `--space-3`.

---

## 6. Radii, icons, and micro-geometry

| Token | Value | Use |
|--------|--------|-----|
| `--radius-sm` | 4px | Buttons, tech items |
| `--radius-pill` | 100px | Status badge |
| `--radius-dot` | 50% | Pulse dot, geo circles |
| `--icon-sm` | 16px | Nav CTA icon, secondary CTA, project arrow |
| `--icon-md` | 18px | Hero primary CTA icon |
| `--size-status-dot` | 6px | Availability indicator |
| `--size-eyebrow-line-w` / `-h` | 32px / 2px | Eyebrow accent bar |

---

## 7. Layout

| Token | Default | Notes |
|--------|---------|--------|
| `--max-width` | 1440px | Navbar inner, hero inner, carousel wrapper, projects rows |
| `--gutter` | `var(--space-12)` | Redefined to `--space-6` at `≤768px` |
| `--navbar-height` | 80px | 70px at `≤768px` |
| `--z-nav` | 1000 | Fixed navbar |
| `--z-carousel-fade` | 10 | Gradient masks over marquee |
| `--blur-backdrop` | 20px | Navbar glass blur |

**Hero height:** `calc(100vh - var(--navbar-height))` so the first screen is exactly one viewport below the fixed nav; the tech strip sits flush at the bottom of that column.

**Projects scroll offset:** `scroll-margin-top: var(--navbar-height)` on `.projects` so in-page anchors clear the nav.

**Sticky project cards:** Each `.project-item` is `position: sticky` with `top: calc(var(--navbar-height) + var(--item-index) * var(--project-top-height))` where `--project-top-height` is **52px** on `.projects`. HTML sets `--item-index` inline per card (0, 1, 2, …) for a stacked deck effect.

---

## 8. Motion and effects

| Token | Value | Use |
|--------|--------|-----|
| `--duration-fast` | 0.2s | Links, secondary hover |
| `--duration-base` | 0.3s | Buttons, primary hovers, tech items |
| `--ease-standard` | ease | Most transitions |
| `--ease-in-out` | ease-in-out | Pulse animation |
| `--duration-pulse` | 2s | Status dot |
| `--duration-marquee` | 30s | Infinite tech carousel |

**Carousel:** Track uses `transform: translateX(calc(-50% - var(--space-2)))` for a seamless duplicated list; pauses on hover.

**Fade masks:** `--carousel-fade-width` (120px), `--carousel-fade-width-sm` (40px at `≤480px`).

---

## 9. Hero-specific tokens

| Token | Purpose |
|--------|---------|
| `--dot-grid-spacing` | Canvas dot grid pitch (px); read in JS via `getComputedStyle` so CSS and canvas match |
| `--hero-content-pad-y` | Vertical padding for hero copy block |
| `--hero-content-pad-y-sm` | Smaller vertical padding on narrow viewports |
| `--hero-headline-size-sm` | Fixed hero title size when carousel is hidden / layout stacks |
| `--hero-subhead-size-sm` | Slightly reduced subhead on small screens |

**Background layer:** `#dot-grid` is a full-bleed `<canvas>` with `pointer-events: none` under content; mouse proximity bulges dots and tints them toward the accent RGB (aligned manually with `--color-teal-rgb` in script).

---

## 10. Section layout patterns

### 10.1 Navbar

- Fixed, transparent with backdrop blur and `--color-border-subtle` bottom edge.
- Three zones: identity + status, text links (hidden `<768px`), primary CTA.
- CTA uses a sliding teal fill (`::before`) and icon nudge on hover.

### 10.2 Hero

- Flex column: flexible inner content area + fixed tech strip.
- Content is **bottom-aligned** within the flex area (`justify-content: flex-end`) for a landing editorial feel.
- **Eyebrow pattern:** Reuses `.hero-eyebrow`, `.hero-eyebrow-line`, `.hero-eyebrow-text` (also used above projects).
- **Primary vs secondary CTA:** Filled dark vs outline; primary gets teal on hover and slight negative translate.

### 10.3 Tech strip

- Full-width bar with top/bottom hairlines; label + infinite scrolling chips.
- Hidden entirely at `≤768px` to simplify small screens.

### 10.4 Projects

- **Header:** Same eyebrow pattern + large `.projects-title`.
- **List:** Each article is a sticky “card” with thin separators (`.project-line`), a compact top row (category + arrow), then a two-column grid (index number + detail) becoming single column on mobile.
- **Tags:** Vertical list with teal horizontal bullet stripes.

Optional **hero geo** (commented in HTML): concentric circles and lines using accent tokens; scaled down or removed at smaller breakpoints.

---

## 11. Responsive breakpoints

| Breakpoint | Main changes |
|-------------|----------------|
| **1024px** | Hero geo shrinks and fades (if enabled) |
| **768px** | Narrower gutter and nav height; hide nav center links and tech carousel; tighten status badge; hero stacks; projects header and card grid simplify; reduced bottom padding on project list |
| **480px** | Narrower carousel fade (only relevant if carousel is shown) |

---

## 12. Files and extension guidance

- **Stylesheet:** `portfolio.css` — all tokens and section styles.
- **Entry page:** `index.html` — structure, French copy, dot-grid script.

**Adding a new section**

1. Reuse `--max-width` + `padding: 0 var(--gutter)` (or the projects header pattern with `clamp` for vertical rhythm).
2. Reuse the eyebrow atoms for consistency.
3. Introduce new primitives on `:root` only if they appear multiple times or carry clear semantic meaning.

**Theming:** Neutrals and `--color-teal-rgb` are structured so a future dark theme could override primitives on `html` or `[data-theme]` without renaming every rule.

---

## 13. Token quick-reference checklist

When adding CSS, prefer:

- Borders/dividers → `--color-border-subtle`
- Muted labels → `--gray-500` + caps + `--tracking-caps`
- Body UI text → `--gray-700`
- Actions → `--pad-button-*`, `--radius-sm`, `--duration-*`
- Page horizontal rhythm → `--gutter`, `--max-width`
- Accent visuals → `--accent` or `rgb(var(--color-teal-rgb) / *)` for new alpha steps

Values that remain **section-local** (not necessarily tokenized) include one-off `clamp()` ranges, geo dimensions, project `--project-top-height`, and canvas animation constants in JS (except spacing, which syncs from `--dot-grid-spacing`).

---

*Last reviewed against `portfolio.css` and `index.html` in this repository.*
