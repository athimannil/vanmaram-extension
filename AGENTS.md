# Guide for AI assistants

Read this before you change the code. [README.md](README.md) has the commands and the supported browsers. [docs/publishing.md](docs/publishing.md) has the rules of each store.

## What this is

A browser extension with one popup that looks up words in the Vanmaram dictionary, from English to Malayalam and back. It has no background script, no content script and no storage. One codebase serves every browser.

## Where things are

- `src/popup/popup.ts`: the search and the results
- `src/popup/language.ts`: decides if a word is English or Malayalam. Its tests are in `language.spec.ts`.
- `src/popup/popup.css`: the style, with light and dark colours as variables at the top
- `manifest/shared.json`: the manifest for every browser
- `manifest/firefox.json`, `manifest/safari.json`: settings for that browser. A key here replaces the whole shared key; the two are not merged deeper.
- `vite.config.ts`: builds `dist/<browser>` and writes its manifest
- `scripts/release.mjs`: makes the store files in `release/`

`dist/` and `release/` are generated. Do not edit or commit them.

## The API

`GET https://www.vanmaram.com/api/meaning/<language>/<word>`

- `<language>` is the language of the word itself: `english` or `malayalam`.
- Found: status 200 with `{ "word", "meaning": ["…"], "source": "<page on the website>", "timestamp" }`.
- Not found: status 404. The popup shows "No meaning found for this word."
- The code is in another repository, the Vanmaram website.

## Rules, and why

- **Do not add `host_permissions`.** The API allows requests from every origin, so none are needed. A new permission warning makes Chrome switch the extension off for existing users until they accept it.
- **Load nothing from other servers.** Fonts and icons are part of the extension. The only request is the word lookup.
- **Collect and store nothing** without asking the owner. The privacy policy and the store forms would have to change first.
- **Set text with `textContent`,** never with `innerHTML`. The meanings come from a server.
- **A word is Malayalam if it has any Malayalam letter.** Everything else is English, so that "well-being" and "don't" work. Do not go back to a pattern of English letters.
- **Keep the fixed popup size on computers,** 400 x 480 px. The browser sizes its window to fit the page, so `100%` or `100vw` can make it collapse. Only the `phone` class, for Android and iPhone, fills the screen.
- **Keep the search box text at 16 px or larger.** iPhones zoom in on smaller fields.
- **Leave the Opera build unminified.** Its store does not accept minified code.
- **Never change the Firefox id** in `manifest/firefox.json`. Firefox would treat it as a different extension.
- **Set the version only through `npm version`,** never in a manifest.

## Before you say it is done

1. `npm test`
2. `npx tsc --noEmit`
3. `npx prettier --check src scripts manifest docs "*.md" package.json vite.config.ts`
4. Build the browsers your change affects and search for:
   - `water`: an English word
   - `well-being`: an English word with a hyphen
   - `വെള്ളം`: a Malayalam word
   - `zzzqq`: a word that does not exist
   - nothing at all
5. For a change to the look, check light, dark and a phone screen 360 px wide.
6. For a change to the Firefox manifest, build it and run `npx web-ext lint -s dist/firefox`. A warning about `data_collection_permissions` is known, see [docs/publishing.md](docs/publishing.md).

Say which browsers you really tested. Loading the Opera or Safari build in Chrome is not a test in Opera or Safari.

`npm run lint` does not work at the moment: ESLint 9 needs an `eslint.config.js`, and the repository has the older `.eslintrc.json`.

## How the owner works

- Make changes on a branch and open a pull request. The owner merges and publishes in the stores.
- Describe each change with before and after, and add pictures for visible changes.
- Update `README.md`, this file and `docs/publishing.md` when a change makes them wrong.

## Adding a browser

1. Try the Chrome build in it first. If it works and the browser installs from the Chrome Web Store, only the README needs a line.
2. Otherwise add `build:<browser>` to `package.json` and the name to the list in `scripts/release.mjs`.
3. Add `manifest/<browser>.json` only if it needs its own settings.
4. Add its store to `docs/publishing.md` and the browser to `README.md`.
