# Relationship Smorgasbord

## ➜ [Open the app: polymory.github.io/smorgasbord](https://polymory.github.io/smorgasbord/)

A small static web app for describing a relationship facet by facet, shown as a sunburst chart.
Clicking a facet switches it between **No**, **Yes** and **Maybe**; every facet starts as No.
Two profiles can be laid over each other to see where they agree and what is worth talking about.

[![Screenshot: sunburst chart with facets marked Yes, Maybe and No](docs/screenshot.jpg)](https://polymory.github.io/smorgasbord/)

**[What is a smorgasbord?](#what-is-a-smorgasbord)** · **[How to use it](#how-to-use-it)** · **[For developers](#for-developers)** · **[Credits](#credits)**

## What is a smorgasbord?

A [smörgåsbord](https://en.wikipedia.org/wiki/Sm%C3%B6rg%C3%A5sbord) is a Swedish buffet with many dishes
to choose from; the word combines *smörgås* (open sandwich) and *bord* (table). Applied to relationships,
it means that people choose together what belongs in their relationship, instead of taking a fixed package
such as "friendship" or "marriage". The idea comes from
[relationship anarchy](https://en.wikipedia.org/wiki/Relationship_anarchy), a term popularised by Andie Nordgren.
According to the [Multiamory podcast](https://www.multiamory.com/podcast/339-the-smorgasbord-of-relationships),
Lyrica Lawrence and Heather Orr of Vancouver Polyamory created the original Relationship Anarchy Smorgasbord
in 2016, and Maxx Hill developed it further in 2018 and 2019. It is meant to start conversations and to
describe a relationship, not to prescribe one, and it works for relationships of any kind.

## How to use it

- **Click a facet** (or focus it with <kbd>Tab</kbd> and press <kbd>Enter</kbd>/<kbd>Space</kbd>) to cycle
  No → Yes → Maybe. Below the chart, the facets are listed by state.
- **DE / EN / ES / FR** at the top right switches the language of the page and the facet labels. The first visit
  follows the browser language; after that, your choice is remembered.
- **Relationship name** (optional) appears in the centre of the chart, in exports and in shared links.
- Your choices are saved automatically in the browser and come back after a reload.
- Light and dark mode follow the system setting.

| Button | What it does |
| --- | --- |
| Save image | Downloads the chart as a PNG |
| Copy link | Copies a link that contains your choices and name |
| Export / Import | Saves your choices as a Markdown file (`## Area (Yes)`, nested `- Facet (No)` lines), or loads one back; JSON files from older versions still import |
| Compare… | Lays another profile over yours (see below) |
| Reset | Clears all choices and the name, after asking |

Opening a shared link shows the state from the link. It replaces your own saved state only once you
change something.

### Comparing two profiles

**Compare…** loads the other person's exported file (Markdown or older JSON) or the link they shared. Each facet is then
coloured by how the two answers relate:

| Colour group | Meaning |
| --- | --- |
| Agree | Both Yes, both Maybe or both No |
| Talk about | One Maybe, the other Yes or No |
| Conflict | One Yes, the other No |

The centre shows how much you agree, counted over all facets; below the chart,
**Agreement per area** breaks this down per top-level facet. **Side by side** switches from the
agreement colours to both answers at once: the inner half of each segment is yours, the outer half the
other person's. Pointing at a facet (or focusing it with the keyboard) highlights it with its parents
and children and shows both answers in the centre.

Clicks still change your own profile. **Edit the other one** switches clicks to the other profile, for
example to fill it in together; those changes are kept only until you end the comparison or reload
(export them first if you want to keep them). **End comparison** returns to the normal view.

### Privacy

Nothing is sent anywhere by the app. A shared link carries your answers inside the URL after `#`,
which browsers do not send to the server, but anyone who has the link can read them. Share links
and exported files only with people you want to see them.

## For developers

- No build step and no dependencies: plain HTML, CSS and JavaScript.
- No server, no analytics and no external fonts. The state lives in `localStorage` and, for shared links,
  in the `#` part of the URL.
- It also works if you just open `index.html` directly.

### Files

| File | Contents |
| --- | --- |
| `index.html` | Page structure |
| `i18n.js` | All interface texts in German, English, Spanish and French |
| `style.css` | Styling; colours are CSS variables for light and dark mode |
| `app.js` | Sunburst drawing, click logic, saving, share links, comparison, export |
| `data.js` | The facet tree with labels in all four languages. Add, rename or remove facets here |
| `docs/` | Screenshot for this README |
| `AGENTS.md` | Notes for coding agents (constraints and conventions) |
| `LICENSE` | MIT licence (covers the code and the facet list) |
| `.github/workflows/pages.yml` | Automatic publishing to GitHub Pages |

### Customising the facets

`data.js` holds a nested tree on `window.FACETS`; `window.FACETS_ROOT_LABEL` is the text in the centre.
Every facet needs a **unique `id`** and a `label` (English); `label_de`, `label_es` and `label_fr` are
the German, Spanish and French labels (without one, the English label is shown).
`window.FACETS_ROOT_LABEL_DE` / `_ES` / `_FR` are the translated centre texts.
Sub-facets go in `children`. Any depth works; the
default list has three levels below the centre.

The `id`s are the keys under which choices are saved, exported and put into share links. Renaming a
`label` is safe; renaming or removing an `id` drops that facet from existing saved states, files and links.

### Adding a language

Add a block for the language code to `window.I18N` in `i18n.js` (copy the `en` block and translate it),
add `label_<code>` to the facets in `data.js`, and add a button with `data-lang="<code>"` to the
`.lang` group in `index.html` (buttons are sorted alphabetically by language code). Missing texts fall back to English.

### Running locally

Open `index.html` in a browser. Alternatively, serve the folder, for example:

```bash
python3 -m http.server
```

and open <http://localhost:8000/>.

### Publishing on GitHub Pages

1. Create a repository on GitHub and push this folder to the `main` branch.
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow runs on every push to `main`. The site is then available at
   `https://<username>.github.io/<repo-name>/`.

All paths are relative, so the site also works under a sub-path and with a custom domain.

## Credits

The facets in `data.js` (structure and English labels) come from
[Sunburst Smorgasbord](https://github.com/duizendnegen/sunburst-smorgasbord) by Pepijn Schoen,
used under the MIT licence (see `LICENSE`). The idea goes back to the
[Relationship Anarchy Smorgasbord](https://www.multiamory.com/podcast/339-the-smorgasbord-of-relationships).
Inspired by [smorgasbord.plusx.black](https://smorgasbord.plusx.black/).
The code in this repository is a separate implementation.
