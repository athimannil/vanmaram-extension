# Vanmaram Extension

## Overview

The Vanmaram Extension is a browser extension designed to provide quick access to the Vanmaram Dictionary. It allows users to look up words (English to Malayalam and Malayalam to English) and get definitions directly from their browser.

**Available on all major browsers:** Chrome Web Store, Firefox Add-ons, and Microsoft Edge Add-ons

## Features

- 🔍 **Quick Word Lookup**: Instant English ↔ Malayalam translations
- 🌐 **Multi-browser Support**: Works on Chrome, Edge, Firefox (also on Android), Opera and Safari
- 🚀 **Fast API Integration**: Powered by Vanmaram Dictionary API
- 🎯 **Smart Language Detection**: Automatically detects input language
- 📱 **Responsive Design**: Clean, accessible popup interface in the design of www.vanmaram.com
- 🌙 **Dark Mode**: Follows the setting of your device

## Browser Compatibility

- **Chrome**: Version 88+ (Manifest V3 support)
- **Firefox**: Version 109+ (Manifest V3 support)
- **Edge**: Version 88+ (Manifest V3 support)
- **Firefox for Android**: Version 120+
- **Opera**: Version 74+ (Manifest V3 support), not in its store yet
- **Safari** on Mac, iPhone and iPad: Version 15.4+, not in the App Store yet

## Installation

### Option 1: Install from Browser Stores (Recommended)

**Chrome Web Store:**
[Install Malayalam Dictionary](https://chromewebstore.google.com/detail/malayalam-dictionary/kbliaiapfnladddeljohhbgghelbdlbl)

**Firefox Add-ons:**
[Install Vanmaram Malayalam Dictionary](https://addons.mozilla.org/en-US/firefox/addon/vanmaram-malayalam-dictionary/)

**Microsoft Edge Add-ons:**
[Install Malayalam Dictionary](https://microsoftedge.microsoft.com/addons/detail/malayalam-dictionary/aobohnohflkcnpbdgadegghhngdcmkan)

### Option 2: Build from Source

1. Clone the repository:
   ```bash
   git clone https://github.com/athimannil/vanmaram-extension.git
   ```
2. Navigate to the project directory:
   ```bash
   cd vanmaram-extension
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## Usage

First, you need to build the extension for your desired browser:

- For Chrome: `npm run build:chrome`
- For Firefox: `npm run build:firefox`
- For Edge: `npm run build:edge`
- For Opera: `npm run build:opera`
- For Safari: `npm run build:safari`

Then, load the extension in your browser:

- For Chrome: Go to `chrome://extensions/`, enable "Developer mode", and click "Load unpacked". Select the `dist/chrome` directory.
- For Firefox: Go to `about:debugging#/runtime/this-firefox`, click "Load Temporary Add-on", and select the `dist/firefox/manifest.json` file.
- For Edge: Go to `edge://extensions/`, enable "Developer mode", and click "Load unpacked". Select the `dist/edge` directory.
- For Opera: Go to `opera://extensions/`, enable "Developer mode", and click "Load unpacked". Select the `dist/opera` directory.
- For Safari: On a Mac with Xcode, run `xcrun safari-web-extension-packager dist/safari` and run the app it creates.

After loading, click on the extension icon in the toolbar to open the popup and start using the dictionary.

## Development

- To build the extension for a specific browser, use one of the following commands:
  ```bash
  npm run build:chrome
  npm run build:firefox
  npm run build:edge
  npm run build:opera
  npm run build:safari
  ```
- The manifest is built from `manifest/shared.json` and the version in `package.json`. Settings for one browser only go in `manifest/<browser>.json`; today Firefox and Safari have one.
- The Opera build is not minified, because Opera's reviewers must be able to read the code.
- After building, follow the "Usage" instructions to load the unpacked extension in your browser for testing.

## Release

1. Raise the version, without creating a tag: `npm version 2.8.0 --no-git-tag-version`
2. Commit the change.
3. Run `npm run release`. It runs the tests, builds every browser and puts these files in `release/`:
   - one zip each for the Chrome, Edge, Firefox and Opera stores
   - a zip for Safari, to upload to the Safari web extension packager in App Store Connect
   - a zip with the source code, which Firefox asks for because the code is bundled

The command needs `zip`, which macOS and most Linux systems have.

## Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes** and test them
4. **Commit your changes**: `git commit -m 'Add amazing feature'`
5. **Push to the branch**: `git push origin feature/amazing-feature`
6. \*\*Open a Pull Request`

### Development Guidelines

- Use TypeScript for type safety
- Follow the existing code style (ESLint + Prettier)
- Test your changes across all supported browsers

## License

This project is licensed under the ISC License (see `package.json` for details).
