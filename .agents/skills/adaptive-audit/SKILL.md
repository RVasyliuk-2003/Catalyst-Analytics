---
name: adaptive-audit
description: Audit a desktop React + SCSS page or component for mobile problems and produce a fix plan. Use before changing any responsive styles. Does not edit files.
---

# Adaptive audit

Do not edit files during this step.

## 1. Learn the project
- `package.json`: React version, build tool, scripts (`build`, `lint`, `typecheck`, `test`).
- SCSS setup: existing breakpoints, mixins, variables, CSS Modules vs global BEM.
- Viewport meta in `index.html`.
- Direction of existing media queries: `max-width` (desktop-first) or `min-width` (mobile-first).

## 2. Search the target for risks
```bash
rg -n "(width|min-width|height):\s*\d{3,}px" src --glob "*.scss"
rg -n "100vh|position:\s*(fixed|absolute)|white-space:\s*nowrap|:hover" src --glob "*.scss"
rg -n "grid-template-columns|flex-wrap|overflow" src --glob "*.scss"
rg -n "<table|onMouseEnter|onMouseLeave|innerWidth" src --glob "*.tsx"
```
A match is a candidate, not a bug. Read the surrounding code before reporting it.

## 3. Output

| Priority | File:line | Problem | Fix | Needs TSX? |
|---|---|---|---|---|

Priorities:
- P1: content or action unreachable, horizontal page scroll, overlapping elements
- P2: hard to use (tiny targets, hover-only actions, unreadable text)
- P3: visual polish (spacing, type scale)

Then list questions that need a product decision. If there are none, continue without asking.
