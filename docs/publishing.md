# Publishing to the stores

`npm run release` makes the files, see [README.md](../README.md#release). This page has what each store asks for. Store rules change, so check the linked page if a store refuses a file. Last checked: December 2026.

## Every store

- The version must be higher than the one in the store.
- Privacy policy: https://www.vanmaram.com/privacy-policy
- Permissions: none.
- Data: only the word that is looked up is sent to www.vanmaram.com.
- Replace the screenshots when the design changes.

## Chrome

- [Developer dashboard](https://chrome.google.com/webstore/devconsole), file `-chrome.zip`
- Brave and other browsers that use the Chrome Web Store get the update from here.
- A new permission warning [switches the extension off](https://developer.chrome.com/docs/extensions/mv3/permission_warnings) for existing users until they accept it.

## Edge

- [Partner Center](https://partner.microsoft.com/dashboard/microsoftedge), file `-edge.zip`

## Firefox, for computers and Android

- [Developer Hub](https://addons.mozilla.org/developers/), file `-firefox.zip`
- The code is bundled, so upload `-source-for-firefox.zip` when it asks for the source code. Build steps for the reviewer: `npm ci`, then `npm run build:firefox`. The result is in `dist/firefox`.
- `gecko_android` in the manifest is what [lists it for Android](https://extensionworkshop.com/documentation/publish/version-compatibility).
- The checker warns that `data_collection_permissions` is missing. It is [not required yet](https://extensionworkshop.com/documentation/develop/firefox-builtin-data-consent/) for extensions that are older than November 2025, but it will be. Once a version has it, every later version must keep it. The owner decides what to declare.

## Opera

- Not published yet. File `-opera.zip`, not the Chrome one.
- [Minified code is not accepted](https://help.opera.com/en/extensions/acceptance-criteria/), and neither are unused files.
- It asks for a category, a short and a long description, and [screenshots](https://help.opera.com/en/extensions/publishing-guidelines/), best at 612 x 408 pixels.

## Safari

- Not published yet. File `-safari.zip`.
- Needs a paid Apple Developer Program membership, but no Mac or Xcode.
- In App Store Connect, create an app for macOS and iOS. Then upload the file under Users and Access, Xcode Cloud, [Safari Web Extension Packager](https://developer.apple.com/documentation/safariservices/packaging-and-distributing-safari-web-extensions-with-app-store-connect).
- Test it with TestFlight before you submit it for review.
