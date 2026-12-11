<p align="center">
  <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/logo.svg" width="96" height="96" alt="Corral’s fox mascot" />
</p>

<h1 align="center">Corral</h1>

<p align="center"><strong>Keep the image. Copy the words.</strong></p>

<p align="center">
  Keep copied screenshots and visual references close. Extract their text on your Mac.<br />
  Open your clipboard beside your mouse pointer with a global shortcut.
</p>

<p align="center">
  <a href="https://github.com/Priyadharshan0903/Corral-Releases/releases/download/v1.3.3/Corral-1.3.3-arm64.dmg"><img src="https://img.shields.io/badge/Download_for_Mac-1.3.3-cf6c48?style=for-the-badge&amp;logo=apple&amp;logoColor=white" alt="Download Corral 1.3.3 DMG for Apple Silicon" /></a>
  <a href="https://Priyadharshan0903.github.io/Corral-Releases/"><img src="https://img.shields.io/badge/Website-Visit-555b64?style=for-the-badge" alt="Visit the Corral website" /></a>
</p>

<p align="center">Image history · On-device OCR · A shortcut to your clipboard</p>

## Your images have more to give

Keep a screenshot from a teammate, a design reference, or a useful piece of
documentation in your clipboard history. Browse the **Images** tab and select
an image to copy it again.

When you need the words inside it, open the image in **OCR**. Corral uses
**Apple Vision on your Mac** to recognize its text on demand; your image is
not uploaded to an OCR service.

- **Copy the full text** from a screenshot instead of retyping it.
- **Copy individual details**: detected links, emails, phone numbers, dates,
  amounts, and numeric codes have their own copy controls.
- **Find it again** by searching the recognized text after extraction.

<p align="center"><img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/reference-card.svg" width="560" alt="Illustrative developer reference image with a terminal command, documentation link, and email address" /></p>

For example, a copied setup screenshot can give you `kubectl get pods -A`,
`https://example.com/docs`, and `hello@example.com` as reusable text. The image
above is illustrative sample content; the screenshots below show the actual
app renderers.

## Your mouse points. Corral follows.

Set the shortcut letter to **E** in Preferences, then press **⌘⇧E** from any
app. Corral opens beside your current mouse pointer, including on another
display, and fits its position near screen edges. Pick what you need without
leaving the window you were working in.

The shortcut is configurable; fresh installs start with **⌘⇧R**.

## A little fox in your menu bar

Corral is a **macOS menu-bar (tray) clipboard manager**. It runs in the
background without keeping a Dock icon visible. Click the fox to open your
clipboard under the menu-bar icon; use the global shortcut to open it beside
your pointer instead. Right-click the fox to reach **Open Library**,
**Preferences**, **Show Clipboard**, or **Quit Corral**.

## Meet your clipboard

The popup keeps saved snippet **names** beside your recent clipboard items.
Saved contents appear in the Library, with no saved-body previews or body search
in the tray popup. Copy a snippet with a click or a keyboard shortcut.

| Dark | Light |
| :---: | :---: |
| <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/popup-dark.png" width="360" alt="Corral’s dark clipboard popup showing saved snippet names" /> | <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/popup-light.png" width="360" alt="Corral’s light clipboard popup showing saved snippet names" /> |

## Keep the useful things nearby

| A place for… | What Corral does |
| :--- | :--- |
| Screenshots and visual references | Keep copied images in history and copy them again from the Images tab. |
| Text inside an image | Extract it on demand with Apple Vision; copy the full result or a detected value. |
| Things you just copied | Captures text, links, and images; search and filter recent items. |
| Commands, links, and repeat replies | Save named snippets, edit their contents, and import text files by line or as a whole. |
| A thought you want to keep | Notes saves automatically, with a word count, copy button, and retry feedback. |
| Your current workspace | A global shortcut opens the popup beside your pointer; pin it to keep it open across Spaces. An unpinned popup dismisses when you switch Spaces. |
| Your preferred look | Light, Dark, or System appearance; Classic, Amber, or Slate foxes with a small tail flick. |

The Library gives saved snippets room to breathe: names and previews on the
left, an editor and Preferences in the sidebar. Search saved contents here,
keep local JSON backups, and adjust your shortcut without leaving your snippets.

For example, give your Kubernetes commands names you can find quickly:

| Saved name | Snippet content |
| :--- | :--- |
| Cluster overview | `kubectl get pods -A` |
| Follow API logs | `kubectl logs -f deployment/api` |
| Local port forward | `kubectl port-forward service/api 8080:80` |

Corral copies these snippets for you to paste into your terminal.

![Corral’s dark Library with an invented saved snippet open in the editor](https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/library-dark.png)

<details>
<summary>See the Library in light mode</summary>

![Corral’s light Library](https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/library-light.png)

</details>

## A small place to think

Notes is a plain-text scratchpad inside the popup. Start typing, leave when you
need to, and come back to your draft.

<p align="center"><img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/notes-dark.png" width="360" alt="Corral’s Notes tab with a plain-text draft, word count, and copy button" /></p>

<details>
<summary>Preferences in dark and light</summary>

| Dark | Light |
| :---: | :---: |
| <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/preferences-dark.png" width="440" alt="Corral’s dark Preferences sidebar" /> | <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/preferences-light.png" width="440" alt="Corral’s light Preferences sidebar" /> |

</details>

Screenshots use the actual app renderers with invented sample content. They
contain no personal clipboard history or credentials.

## Made for the keyboard

| Shortcut | Action |
| :--- | :--- |
| **⌘⇧E** (set E in Preferences) | Open Corral beside your mouse pointer from any app. |
| **⌘⇧R** | Default global shortcut on a fresh install; choose your own letter in Preferences. |
| **⌘1–⌘9** | Copy a visible item, or open it in the OCR tab. |
| **↑ / ↓** | Move through the list. |
| **Return** | Copy or open the selected item. |
| **⌘K** | Focus search. |
| **Escape** | Close the popup or leave OCR details. |

Picking an item copies it and dismisses the popup; paste with **⌘V**. Optional
Quick paste delivers text to the previous app and requires macOS Accessibility
permission. Fox animation respects Reduce Motion. The menu-bar icon stays
monochrome; changing the fox updates the app’s branding and running Dock icon.

## Download and run

Download the [Apple Silicon DMG](https://github.com/Priyadharshan0903/Corral-Releases/releases/download/v1.3.3/Corral-1.3.3-arm64.dmg),
open the disk image, and drag **Corral.app** into **Applications**. Its fox lives in the
menu bar; the app does not keep a Dock icon visible.

This build is not Apple-notarized. macOS may block its first
opening. After trying to open it, review **System Settings → Privacy & Security**
and use **Open Anyway** only if you trust the download. See
[Apple’s current instructions](https://support.apple.com/en-us/102445).
Other published downloads are on [Corral Releases](https://github.com/Priyadharshan0903/Corral-Releases/releases).

Clipboard history, snippets, and notes are stored locally at
`~/Library/Application Support/dev.corral.tauri-proto/corral-data.json`, with
secret snippets encrypted by a key kept in your login Keychain. Corral does not
upload clipboard contents to a cloud service and makes no network requests;
new versions are downloaded from GitHub Releases. JSON backup files stay
wherever you save them.

## Development

The source repository is private. This source is the Tauri version of Corral,
which replaces the Electron app behind the 1.3.3 download above. In an
authorized checkout you need macOS, **Node.js 22.12 or newer**, **Rust**
(stable, through rustup), and Apple’s command-line tools for the Swift OCR helper.

```bash
npm ci
npm run dev
```

Check JavaScript syntax, then run the UI tests (a lightweight DOM) and the Rust
tests (storage, secrets, images, OCR, popup placement):

```bash
npm run check
npm test
```

Live macOS behavior (Spaces, fullscreen, quick paste, native appearance) still
needs a desktop check.

If the popup misbehaves, choose **Show Logs in Finder** from the menu-bar fox’s
menu, note the approximate time and whether you had just switched Spaces, woken
your Mac, or connected a display, and share the log when reporting the issue.
Corral keeps a small rolling log in its data folder. It records events, ids,
counts and timings, never clipboard contents, snippets, or Notes.

### Build the app

```bash
npm run build
```

The app and a DMG land in `src-tauri/target/release/bundle/`. For signing,
installing a local build, and publishing a release, see
`PUBLISHING.md`. The public download is Apple Silicon only;
Intel distribution also needs an Intel-compatible OCR helper.

The foxes are editable SVGs. Generate their app icons and 1×/2× menu-bar PNGs
with Core Graphics, or preserve the chosen tray assets while rebuilding only
the app icons:

```bash
npm run build:icons
npm run build:icons -- --app-only
```

### Work on the website

```bash
npm run website:build
npm run website:serve
```

The static output is `website/dist/`. The builder uses public release metadata,
with a tracked snapshot as an offline fallback; the deployed page does not need
a live GitHub API request. Website details are in `website/README.md`.

### Regenerate screenshots

The capture harness renders the real popup and Library pages in headless
Chrome with invented sample data:

```bash
node scripts/capture-browser-screenshots.js --social-card scripts/social-card.html
```

More options are in `scripts/SCREENSHOTS.md`.

### Project layout

```text
src/            Web UI that the app’s windows load
  popup/        Clipboard popup
  manager/      Library and Preferences window
  shared/       Bridge to the Rust commands, themes, fox selection
  assets/       Fox logos, app icons, menu-bar artwork
src-tauri/      The app itself, in Rust
  native/       Apple Vision OCR helper, bundled with the app
tests/          UI tests; Rust tests sit next to the code they test
scripts/        Website tooling, screenshots, icon generation
docs/           Screenshots, design notes, the Tauri migration plan and log
website/        Public landing page and tracked release metadata
```

Two patterns decide where code goes, so new files have an obvious home:

- **The web UI is organized by window.** Each window has a folder with its
  page, script and styles under one name (`popup/popup.html`, `popup.js`,
  `popup.css`); what both windows use sits in `shared/`.
- **The Rust app is layered**, and each layer calls only the layers below it.
  A test (`layers_only_call_downward`) fails if code calls upward.

```text
src-tauri/src/
  lib.rs        Start here: the layers, and startup
  commands.rs   1. What the web UI can call (window.corral); each command calls one service
  services/     2. What the app does, one file per feature; each owns its part of state.rs
  domain/       3. Rules and data formats, no Tauri, unit tested
  platform/     4. macOS, the Keychain, the log file, the Electron version's data
```

A new feature is a service (plus a command if the UI calls it). A new rule or
format goes in `domain/`, a new system call in `platform/`.
