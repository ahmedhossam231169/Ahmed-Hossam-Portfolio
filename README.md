# Ahmed Hossam — Portfolio

Single-page portfolio. Plain HTML/CSS/JS — no build step, no dependencies.

## Files

- `index.html` — content and structure
- `styles.css` — design tokens (dark/light), layout, micro-interactions
- `script.js` — theme toggle, navbar behavior, scroll reveals, card tilt

## Run locally

Open `index.html` directly, or serve the folder:

```
npx http-server . -p 4173
```

## Deploy to GitHub Pages

1. Create a repo named `portfolio` (or `ahmedhossam231169.github.io` for a root site).
2. Push these files to the `main` branch.
3. Repo → Settings → Pages → Source: `main` / root.

If the repo name isn't `portfolio`, update the `og:url` and `canonical` URLs in `index.html`.

## Notes

- Theme: defaults to the visitor's `prefers-color-scheme`, falls back to dark; the toggle persists the choice in `localStorage`.
- Reveal animations are gated behind an `html.js` class, so content is never hidden if JavaScript doesn't run. `prefers-reduced-motion` disables all motion.
- Project preview images are inline SVG mockups that adapt to the theme — replace them with real screenshots by swapping the `.browser__screen` SVGs for `<img loading="lazy">` tags when ready.
