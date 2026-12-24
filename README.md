# Vanmaram Extension

Look up words in the [Vanmaram dictionary](https://www.vanmaram.com) from your browser's toolbar, from English to Malayalam and from Malayalam to English.

## Features

- **Both directions:** type an English or a Malayalam word. The extension detects the language.
- **The same look as the website:** light and dark, following the setting of your device.
- **Fits phones:** the popup fills the screen on Android and iPhone.
- **Private:** the extension asks for no permissions. It sends only the word you look up to www.vanmaram.com. See the [privacy policy](https://www.vanmaram.com/privacy-policy).

## Supported browsers

| Browser                     | From version | Where to get it                                                                                                         |
| --------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Chrome                      | 88           | [Chrome Web Store](https://chromewebstore.google.com/detail/malayalam-dictionary/kbliaiapfnladddeljohhbgghelbdlbl)      |
| Brave                       | 88           | The Chrome Web Store, same link                                                                                         |
| Edge                        | 88           | [Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/malayalam-dictionary/aobohnohflkcnpbdgadegghhngdcmkan) |
| Firefox                     | 109          | [Firefox Add-ons](https://addons.mozilla.org/firefox/addon/vanmaram-malayalam-dictionary/)                              |
| Firefox for Android         | 120          | Not in the store yet                                                                                                    |
| Opera                       | 74           | Not in the store yet                                                                                                    |
| Safari on Mac, iPhone, iPad | 15.4         | Not in the App Store yet                                                                                                |

Other browsers that install from the Chrome Web Store, such as Vivaldi, should work too. Chrome on Android does not support extensions.

## Build it yourself

You need [Node.js](https://nodejs.org) 22.6 or later.

```bash
git clone https://github.com/athimannil/vanmaram-extension.git
cd vanmaram-extension
npm install
```

Build for your browser, then load the result:

| Browser | Build                   | Load                                                                                                    |
| ------- | ----------------------- | ------------------------------------------------------------------------------------------------------- |
| Chrome  | `npm run build:chrome`  | `chrome://extensions`, turn on "Developer mode", "Load unpacked", choose `dist/chrome`                  |
| Edge    | `npm run build:edge`    | `edge://extensions`, turn on "Developer mode", "Load unpacked", choose `dist/edge`                      |
| Opera   | `npm run build:opera`   | `opera://extensions`, turn on "Developer mode", "Load unpacked", choose `dist/opera`                    |
| Firefox | `npm run build:firefox` | `about:debugging#/runtime/this-firefox`, "Load Temporary Add-on", choose `dist/firefox/manifest.json`   |
| Safari  | `npm run build:safari`  | On a Mac with Xcode, run `xcrun safari-web-extension-packager dist/safari`, then run the app it creates |

Click the extension's icon in the toolbar to open the popup.

## Development

All browsers share the same code. Only the manifest and a few build settings differ.

| Path                      | What it holds                                                    |
| ------------------------- | ---------------------------------------------------------------- |
| `src/popup/`              | The popup: page, style, search and language detection            |
| `src/fonts/`              | The fonts, so that nothing is loaded from other servers          |
| `manifest/shared.json`    | The manifest for every browser                                   |
| `manifest/<browser>.json` | Settings for one browser only. Today Firefox and Safari have one |
| `public/`                 | The logo and icons                                               |
| `scripts/release.mjs`     | Makes the files for the stores                                   |
| `docs/publishing.md`      | What each store asks for                                         |
| `AGENTS.md`               | Rules and checks for AI assistants. `CLAUDE.md` points to it     |

- The version is set only in `package.json`. The build copies it into every manifest.
- The Opera build is not minified, because Opera's reviewers must be able to read the code.
- `npm test` runs the tests, and `npm run format` formats the code with Prettier.
- To use another API while you develop, put `VITE_API_URL` in `src/.env.local`. It must allow requests from other origins. Remove it before a release.

## Release

1. Raise the version, for example: `npm version 2.9.0 --no-git-tag-version`
2. Commit the change.
3. Run `npm run release`. It runs the tests, builds every browser and puts these files in `release/`:

| File ends with            | Upload it to                                        |
| ------------------------- | --------------------------------------------------- |
| `-chrome.zip`             | Chrome Web Store                                    |
| `-edge.zip`               | Edge Add-ons                                        |
| `-firefox.zip`            | Firefox Add-ons, for computers and Android          |
| `-source-for-firefox.zip` | Firefox Add-ons, when it asks for the source code   |
| `-opera.zip`              | Opera add-ons                                       |
| `-safari.zip`             | Safari Web Extension Packager, in App Store Connect |

The command stops if there are uncommitted changes. It needs `zip`, which macOS and most Linux systems have.

What each store asks for is in [docs/publishing.md](docs/publishing.md).

## Contributing

The rules of the code, and the reasons for them, are in [AGENTS.md](AGENTS.md). It is written for AI assistants and is useful for people too.

1. Fork the repository.
2. Create a branch: `git checkout -b my-change`
3. Make your change, then run `npm test` and `npm run format`.
4. Try the extension in the browsers your change affects.
5. Commit, push the branch and open a pull request.

## License

ISC, see `package.json`. The Noto fonts have their own license, see `src/fonts/OFL.txt`.
