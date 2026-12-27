---
name: scss-responsive
description: Write responsive SCSS for an existing desktop-first layout (breakpoints, mixins, fluid sizes, grid and flex fixes). Use when editing .scss files for tablet or phone screens.
---

# Responsive SCSS

## Direction
Match the project. For an existing desktop-first codebase use `max-width` overrides.
Do not rewrite it to mobile-first: that risks breaking the desktop.

## Breakpoints
Use the project's own. If none exist, copy `assets/_breakpoints.scss` into the styles folder:

```scss
@use '../styles/breakpoints' as bp;

.cards {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;

  @include bp.below(lg) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @include bp.below(sm) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
}
```

Keep media queries next to the selector they change. Add a breakpoint where the layout breaks,
not for a specific phone model.

## Common fixes
| Problem | Fix |
|---|---|
| `width: 600px` | `width: 100%; max-width: 600px;` |
| Grid column overflows | `minmax(0, 1fr)` instead of `1fr` |
| Flex child overflows | `min-width: 0` on the child |
| Row does not fit | `flex-wrap: wrap` or `flex-direction: column` |
| Huge heading | `font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem)` |
| Large section padding | `padding-inline: clamp(16px, 4vw, 64px)` |
| `100vh` cut by browser bars | `height: 100vh; height: 100dvh;` |
| Image overflows | `max-width: 100%; height: auto;` |
| Long word or URL | `overflow-wrap: anywhere` |

Use container queries (`container-type: inline-size`) when a component's layout depends on
its parent width rather than the screen, and the project's browser targets allow it.

## Avoid
- `overflow-x: hidden` on `body` to mask overflow. Find the element that causes it.
- `!important` to beat specificity.
- Scaling the whole page with `zoom` or `transform: scale`.
