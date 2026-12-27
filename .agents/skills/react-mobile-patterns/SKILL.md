---
name: react-mobile-patterns
description: Mobile UI patterns in React + TypeScript (drawer navigation, table to cards, bottom sheet, filters) for cases CSS alone cannot solve. Use when mobile needs different markup or behaviour.
---

# React mobile patterns

Try CSS first. Branch in JS only when markup or behaviour must differ.

## Detecting the viewport
Use `assets/useMediaQuery.ts` (React 18+) unless the project already has a hook.

```tsx
const isMobile = useMediaQuery('(max-width: 767.98px)');
```

- Never read `window.innerWidth` during render.
- Never sniff the user agent.
- With SSR the hook returns `false` on the server: make sure the desktop markup is a safe first paint.

## Patterns
| Desktop | Mobile | Notes |
|---|---|---|
| Horizontal nav | Burger + drawer | Close on navigation and Escape |
| Data table | Cards, or a scrollable wrapper | Cards for reading records, scroll for comparing columns |
| Sidebar filters | Button + bottom sheet | Show the number of active filters |
| Centered modal | Full screen or bottom sheet | Content scrolls, actions stay reachable |
| Hover menu | Tap to toggle | Use a `button` with `aria-expanded` |
| Multi-column form | One column | Keep the logical field order |

## Rules
- Share data and logic between variants: one hook or one set of props, two views.
- Do not render both variants and hide one with CSS when they have state, effects or ids.
- Resizing must not lose form input: keep state above the branch.
- Overlays: prefer native `<dialog>` with `showModal()`. Lock background scroll and return focus to the trigger.
