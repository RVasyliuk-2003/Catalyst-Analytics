---
name: touch-a11y
description: Make adapted mobile UI usable by touch and accessible (target size, hover replacement, inputs, safe areas, focus). Use for buttons, links, forms, menus and overlays.
---

# Touch and accessibility

## Targets
- Aim for at least 44x44px. WCAG 2.2 AA minimum is 24x24px.
- Enlarge the hit area with padding, not necessarily the icon.
- Keep space between destructive and common actions.

## Hover
- Nothing may be reachable only by hover.
- Wrap decorative hover effects in `@media (hover: hover)`.
- Keep a visible `:focus-visible` style.

## Forms
- Input font size at least 16px, otherwise iOS Safari zooms on focus.
- Set `type`, `inputmode`, `autocomplete` and `enterkeyhint` where they apply.
- The submit button must stay reachable with the on-screen keyboard open.

## Screen edges
`env(safe-area-inset-*)` needs `viewport-fit=cover`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
```
```scss
.bottom-bar {
  padding-bottom: calc(12px + env(safe-area-inset-bottom));
}
```

Never add `user-scalable=no` or `maximum-scale=1`.

## Semantics
- `button` for actions, `a` for navigation, no clickable `div`.
- Icon-only buttons need `aria-label`.
- Visual order must match DOM order: avoid reordering with CSS `order`.
