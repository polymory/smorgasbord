# Contributing

Plain HTML, CSS and JavaScript, with no build step and no dependencies.
For what the app does, see [How it works](https://polymory.github.io/smorgasbord/#help).

## Running locally

Open `index.html` in a browser, or start a server in this folder and open <http://localhost:8000/>:

```bash
python3 -m http.server
```

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page structure |
| `i18n.js` | All interface and help texts in German, English, Spanish and French |
| `data.js` | The facet tree with its labels |
| `app.js` | Chart, clicks, saving, share links, comparison, import and export |
| `style.css` | Styling; colours are CSS variables for light and dark mode |
| `.github/workflows/pages.yml` | Publishing; new files the site needs go in its `cp` line |

## Help texts

Explanations for users live only in `i18n.js` (`helpHtml`, `aboutHtml`), in all four languages.
The README just links to them via `#help` and `#about`.

## Facets

Facets are a nested tree in `data.js`, with sub-facets in `children`. Each needs a **unique `id`**, a `label` (English)
and `label_de`, `label_es` and `label_fr`. `window.FACETS_ROOT_LABEL` (and `_DE`, `_ES`, `_FR`) is the text in the centre.

- **Changing or removing an `id`** drops that facet from saved states, share links and old JSON exports.
- **Changing a `label`** can stop older Markdown exports from importing that facet and those below it.

## Adding a language

1. `i18n.js`: copy the `en` block and translate it. Missing texts fall back to English.
2. `data.js`: add `label_<code>` to the facets and set `window.FACETS_ROOT_LABEL_<CODE>`.
3. `index.html`: add a button with `data-lang="<code>"` to `.lang`, sorted by code.
4. `app.js`: add the new labels to `labelsOf` and `ROOT_LABELS`, so that Markdown import recognises them.

## Publishing your own copy

Push to `main` on GitHub and choose **GitHub Actions** under **Settings → Pages → Source**.
Every push to `main` then publishes to `https://<username>.github.io/<repo-name>/`.
