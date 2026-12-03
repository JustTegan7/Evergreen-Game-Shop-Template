# UI polish standard (built into the template)

Condensed from Emil Kowalski's open-source UI skills. What the template
already does, so every client site gets it for free:

| Area | What's built in | Where |
|---|---|---|
| Press feedback | `press` class: 160ms ease-out, scale 0.97 on tap | `globals.css`, Button, header, FAQ |
| Motion curves | `--ease-out`, `--ease-in-out` custom curves; no ease-in | `globals.css` |
| Section entrance | fade + 16px rise while scrolling in, pure CSS, no JS | `[data-reveal]`, Section |
| FAQ + menu | smooth open/close, menu drops in (`@starting-style`) | `globals.css` |
| Reduced motion | movement removed, fades kept | `globals.css` |
| Hover | only on real mouse/trackpad (Tailwind 4 default) | everywhere |
| Mobile baseline | theme-color per scheme, viewport-fit + safe areas, keyboard resizes page, no tap flash, 16px inputs (no iPhone zoom), 44px tap targets, zoom never disabled | `layout.tsx`, `globals.css` |
| Long content | long names/emails wrap instead of overflowing; empty lists hide their section | Header, Footer, Services, Reviews |

## Rules for anything new
- Animate only `transform` and `opacity`. Never `transition: all`.
- Enter/exit: ease-out. Press: 100-160ms. Menus: 150-250ms. Modals: 200-500ms.
- Never animate from `scale(0)`; start at 0.95 + opacity 0.
- Add `press` to anything tappable.
- Hero heights: `100svh`, app shells `100dvh`, never `100vh`.
- Break-test before delivery: very long names, unbreakable emails, zero
  items, emoji, non-Latin text. Test on a real phone.
