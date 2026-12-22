# AGENTS.md

Notes for coding agents working in this repository.

## What this is

Relationship Smorgasbord: a static, single-page web app. People mark relationship facets
as Yes / Maybe / No on a clickable sunburst chart. It is published on GitHub Pages
by `.github/workflows/pages.yml` on every push to `main`.

## Hard constraints

- **No build step, no dependencies, no frameworks.** Plain HTML, CSS and JavaScript that also
  works when `index.html` is opened straight from disk (`file://`). Do not add npm, bundlers,
  CDNs or ES modules (`type="module"` breaks on `file://`).
- **Nothing leaves the browser.** No network requests, analytics or external fonts. State lives
  in `localStorage` and in the URL fragment (`#s=…`), which is never sent to a server.
- Keep all paths relative, so the site works under a GitHub Pages sub-path.
- The UI is multilingual (German, English, Spanish, French). Every user-visible text goes through `t()`
  in `app.js` with its key in each of the `en`, `de`, `es` and `fr` blocks of `i18n.js`; static HTML uses `data-i18n*` attributes.

## Files

| File | Role |
| --- | --- |
| `index.html` | Page structure; loads `i18n.js`, `data.js`, then `app.js` as classic scripts |
| `i18n.js` | UI texts on `window.I18N` (`en`, `de`, `es`, `fr`); keys ending in `Html` are inserted as HTML |
| `app.js` | One IIFE: tree layout, SVG drawing, click cycling, storage, share link, Markdown/PNG export, Markdown/JSON import |
| `data.js` | Facet tree on `window.FACETS` (`label` English, plus `label_de`, `label_es`, `label_fr`) and the centre labels `window.FACETS_ROOT_LABEL` / `FACETS_ROOT_LABEL_DE` / `_ES` / `_FR` |
| `style.css` | All styling; colours are CSS variables with light and dark themes |
| `stuff/` | Local sample/private data, never commit it |

## Conventions

- Facet `id`s in `data.js` are the storage keys for saved states, old JSON exports and share links.
  Markdown exports list facets by label (`## Area (State)`, nested `- Facet (State)`); import matches them by
  their label path in any language, so renaming a label can break re-importing older Markdown files.
  Never rename or reuse an existing id; ids must be unique across the whole tree.
- States are `"yes" | "maybe" | "no"`; "no" is the default and is not stored (a missing entry means No,
  and loaded "no" entries are dropped). There is no "open" state. Share links encode them
  as `1 | 2 | 3` (`STATE_CODE`). Keep JSON import (`app`, `version`, `title`, `states`) and the
  `#s=` link format backward compatible: old files and links must keep loading.
- Colours go through CSS variables in `style.css`; set both the light and the dark values.
  PNG export copies computed styles into attributes, so styling must work via CSS on SVG elements.
- Language choice is stored under `relationship-smorgasbord.lang` in `localStorage`; it is not part of
  share links or exports. New facets need `label_de`, `label_es` and `label_fr` too. Translations address the reader
  informally (du / tú / tu). The language buttons in `index.html` stay sorted alphabetically by code.
- Keep the chart keyboard-accessible (`tabindex`, `role="button"`, `aria-label` on segments).

## Checking changes

There are no automated tests. Serve the folder (for example `python3 -m http.server`) or open
`index.html`, then check by hand: clicking cycles states, reload keeps them, Copy link / Export /
Import round-trip, Save image produces a PNG, both light and dark mode look right, and switching DE / EN / ES / FR updates all
texts (check that long labels still fit in the chart).
Watch the browser console for errors.
