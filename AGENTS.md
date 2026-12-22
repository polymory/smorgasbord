# AGENTS.md

Relationship Smorgasbord: a static single-page app for marking relationship facets as Yes / Maybe / No on a sunburst
chart. Every push to `main` publishes it on GitHub Pages. Read `CONTRIBUTING.md` for files, facets and languages.

## Hard constraints

- **No build step, dependencies or frameworks.** It must work from `file://`, so no npm, bundlers, CDNs or ES modules.
- **Nothing leaves the browser.** No network requests, analytics or external fonts. State lives in `localStorage` and
  the URL fragment (`#s=…`).
- **Relative paths only**, so the site works under a sub-path.
- **Old data must keep loading:** `#s=` links, JSON exports (`app`, `version`, `title`, `states`) and Markdown exports.
  Never rename or reuse a facet `id`. Renaming a label can break importing older Markdown exports.
- Never commit `stuff/` (local private data).

## Conventions

- Every user-visible text goes through `t()` with a key in all four `i18n.js` blocks (`en`, `de`, `es`, `fr`); static HTML
  uses `data-i18n*`. Keys ending in `Html` are inserted as HTML. Address the reader informally (du / tú / tu).
- When a feature changes, update `helpHtml` in `i18n.js`, not the README. Keep the `#help` and `#about` anchors working.
- States are `"yes" | "maybe" | "no"`, encoded in links as `1 | 2 | 3` (`STATE_CODE`). "no" is the default and is never
  stored; there is no "open" state.
- Language and theme are stored under `relationship-smorgasbord.lang` and `.theme`, not in share links or exports.
  Without a stored theme the page follows the system setting; choosing the system's own theme clears the stored one.
- Colours are CSS variables with light and dark values. Style SVG elements via CSS; PNG export copies the computed styles.
- Keep the chart keyboard-accessible (`tabindex`, `role="button"`, `aria-label` on segments).

## Checking changes

There are no automated tests. Check in the browser, with the console open:

- clicking cycles states, and a reload keeps them
- Copy link, Export / Import and Save image work
- light and dark mode look right
- all four languages switch fully, and long labels fit in the chart
