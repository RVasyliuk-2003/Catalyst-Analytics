---
name: responsive-verify
description: Verify a mobile adaptation (build, lint, viewport widths, overflow, desktop regression). Use after responsive changes and before reporting them as done.
---

# Responsive verify

## 1. Static checks
Run the scripts that exist in `package.json`: typecheck, lint, build, test.

## 2. Viewports
Widths: 320, 360, 390, 768, 1024, 1280. Also one phone in landscape (844x390).

If a browser tool or Playwright is already available, open the page, take screenshots and
compare 1280px before and after. Do not install tools without approval.

## 3. Find horizontal overflow
Run in the browser console:

```js
const max = document.documentElement.clientWidth;
[...document.querySelectorAll('body *')].filter(
  (el) => el.getBoundingClientRect().right > max + 1,
);
```
Elements inside an intentional horizontal scroller are expected.

## 4. Checklist
- [ ] No horizontal page scroll at 320px
- [ ] Every desktop action is reachable on mobile
- [ ] Menus and modals open, close and scroll
- [ ] Long text and empty states do not break the layout
- [ ] Desktop at 1280px is unchanged

## 5. Honesty
Mark each item as checked, failed or not checked. A successful build does not prove the
layout works. If you could not render the page, say so and list what to check by hand.
