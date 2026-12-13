<p align="center">
  <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/logo.svg" width="96" height="96" alt="Corral’s fox mascot" />
</p>

<h1 align="center">Corral</h1>

<p align="center"><strong>Keep the image. Copy the words.</strong></p>

<p align="center">
  A free clipboard manager for your Mac.<br />
  Keep copied screenshots and visual references close. Extract their text on your Mac.<br />
  Open your clipboard beside your mouse pointer with a global shortcut.
</p>

<p align="center">
  <a href="https://github.com/Priyadharshan0903/Corral-Releases/releases/latest"><img src="https://img.shields.io/badge/Download_for_Mac-macOS_13+-cf6c48?style=for-the-badge&amp;logo=apple&amp;logoColor=white" alt="Download the latest Corral for Apple Silicon, macOS 13 or later" /></a>
  <a href="https://Priyadharshan0903.github.io/Corral-Releases/"><img src="https://img.shields.io/badge/Website-Visit-555b64?style=for-the-badge" alt="Visit the Corral website" /></a>
</p>

<p align="center">Image history · On-device OCR · Secret snippets · A shortcut to your clipboard</p>

## Your images have more to give

Keep a screenshot from a teammate, a design reference, or a useful piece of
documentation in your clipboard history. Browse the **Images** tab and select
an image to copy it again.

When you need the words inside it, click **Extract text** on the image, or
select it and press **⌘E**. Corral uses **Apple Vision on your Mac** to
recognize its text on demand; your image is not uploaded to an OCR service.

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
your pointer instead. Right-click the fox to reach **Show Clipboard**,
**Open Library**, **Preferences**, **Show Logs in Finder**, or **Quit Corral**.

## Meet your clipboard

The popup keeps saved snippet **names** beside your recent clipboard items,
with each one's kind and age. Saved contents appear in the Library, never in
the tray popup. Copy a snippet with a click or a keyboard shortcut.

| Dark | Light |
| :---: | :---: |
| <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/popup-dark.png" width="360" alt="Corral’s dark clipboard popup showing saved snippet names" /> | <img src="https://Priyadharshan0903.github.io/Corral-Releases/assets/screenshots/popup-light.png" width="360" alt="Corral’s light clipboard popup showing saved snippet names" /> |

## Secrets stay secret

Mark a snippet **secret** for passwords, API tokens and keys:

- It is **encrypted** in Corral's data file with a key kept in your login
  Keychain.
- It stays **hidden** in the popup and shows only as dots in the Library.
- After you copy it, Corral marks it as concealed for other clipboard tools
  and **clears it from the clipboard after 45 seconds**.
- Snippets that look like tokens or keys are marked secret **automatically**.

Corral also skips anything a password manager puts on the clipboard as
concealed, so those never enter your history.

## Keep the useful things nearby

| A place for… | What Corral does |
| :--- | :--- |
| Screenshots and visual references | Keep copied images in history and copy them again from the Images tab. |
| Text inside an image | Extract it on demand with Apple Vision; copy the full result or a detected value. |
| Passwords, tokens and keys | Save them as secret snippets: encrypted, hidden, and cleared from the clipboard after 45 seconds. |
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
| **⌘1–⌘9** | Copy a numbered item. |
| **↑ / ↓** | Move through the list. |
| **Return** | Copy the selected item. |
| **⌘E** | Extract text from the selected image. |
| **⌘K** | Focus search. |
| **Escape** | Close the popup, or go back from extracted text. |

Picking an item copies it and dismisses the popup; paste with **⌘V**. Optional
Quick paste delivers text to the previous app and requires macOS Accessibility
permission. Fox animation respects Reduce Motion. The menu-bar icon stays
monochrome; changing the fox updates the fox inside Corral.

## Download and run

Corral needs an **Apple Silicon Mac** with **macOS 13 or later**.

Download the DMG from the
[latest release](https://github.com/Priyadharshan0903/Corral-Releases/releases/latest),
open the disk image, and drag **Corral.app** into **Applications**. Its fox lives in the
menu bar; the app does not keep a Dock icon visible.

- **First launch.** Corral is not signed with an Apple Developer ID or
  notarized, so macOS may block its first opening. After trying to open it,
  review **System Settings → Privacy & Security** and use **Open Anyway** only
  if you trust the download. See
  [Apple’s current instructions](https://support.apple.com/en-us/102445).
- **Quick paste.** macOS asks for **Accessibility** permission the first time
  you use it. If it keeps asking after you allow it (common after an update),
  remove Corral from **Privacy & Security → Accessibility** with the **−**
  button and add it again.
- **Updates.** Corral does not check for updates. Download a new version from
  [Corral Releases](https://github.com/Priyadharshan0903/Corral-Releases/releases)
  and replace the app in Applications; your data stays where it is.
- **Coming from Corral 1.x?** Export a backup from its Preferences before you
  update, then import it in Corral 2 under Preferences → Backup and restore.

Clipboard history, snippets, and notes are stored locally at
`~/Library/Application Support/dev.corral.tauri-proto/corral-data.json`, with
secret snippets encrypted by a key kept in your login Keychain. Corral does not
upload clipboard contents to a cloud service and makes no network requests;
new versions are downloaded from GitHub Releases. JSON backup files stay
wherever you save them.
