# Duplicate Current Tab

A tiny, focused Chrome extension that lets you **duplicate the current browser tab directly from the right-click context menu**.

Instead of using keyboard shortcuts, dragging tabs, or navigating through Chrome's tab controls, this extension adds a simple **“Duplicate current tab”** option whenever you right-click on a webpage.

---

## 🔎 Overview

**Duplicate Current Tab** is a lightweight Chrome extension built around a single purpose:

> Make duplicating the current browser tab available from Chrome's right-click context menu.

Once the extension is installed, right-clicking on a webpage displays:

**Duplicate current tab**

Selecting that option tells Chrome to create a duplicate of the selected tab.

The extension intentionally does not include a popup, settings page, external website, tracking system, analytics, or unnecessary functionality. Its entire purpose is to provide a convenient context-menu action for duplicating tabs.

---

## ✨ Features

### Duplicate the current tab

Right-click anywhere on a webpage and select:

> **Duplicate current tab**

Chrome then duplicates the selected tab.

### Minimal interface

There is no popup or additional user interface to learn.

The extension integrates directly into Chrome's existing context menu.

### Lightweight

The extension consists of a small background script and uses Chrome's built-in APIs to perform its job.

### No external dependencies

The extension does not require:

* npm
* Node.js
* external libraries
* frameworks
* remote servers
* APIs
* databases

### No data collection

The code does not send browsing information anywhere.

There are no:

* analytics services
* tracking scripts
* external requests
* user accounts
* telemetry systems

---

# ⚙️ How It Works

The extension has two main responsibilities:

1. Create a context-menu item when the extension is installed.
2. Duplicate the tab when that context-menu item is clicked.

The flow is essentially:

```text
Chrome starts / extension is installed
              │
              ▼
       onInstalled fires
              │
              ▼
   Context menu is created
              │
              ▼
     User right-clicks
        on a webpage
              │
              ▼
"Duplicate current tab" appears
              │
              ▼
       User clicks it
              │
              ▼
     Click event fires
              │
              ▼
      Current tab ID found
              │
              ▼
      chrome.tabs.duplicate()
              │
              ▼
       Tab is duplicated
```

---

# 📦 Installation

## Option 1: Install as an unpacked extension

If you want to run the extension locally while developing it, you can load it directly into Chrome.

### Step 1 — Clone or download the project

Download the repository to your computer.

For example:

```bash
git clone <your-repository-url>
```

Then enter the project directory:

```bash
cd duplicate-current-tab
```

If you are not using Git, you can simply download the project as a ZIP file and extract it.

---

### Step 2 — Open Chrome's Extensions page

Open:

```text
chrome://extensions
```

---

### Step 3 — Enable Developer Mode

In the top-right corner of the Extensions page, enable:

**Developer mode**

---

### Step 4 — Load the extension

Click:

**Load unpacked**

Select the directory containing your extension files.

Chrome should now load the extension.

---

### Step 5 — Test the extension

Open any normal webpage.

Right-click on the page.

You should see:

> **Duplicate current tab**

Click it.

Chrome should create a duplicate of the current tab.

---

# 🖱️ Usage

Using the extension is intentionally simple.

### 1. Open a webpage

Navigate to any webpage in Chrome.

For example:

```text
https://example.com
```

### 2. Right-click

Right-click somewhere on the page.

### 3. Select the extension option

Click:

> **Duplicate current tab**

### 4. Enjoy the duplicated tab

Chrome will duplicate the selected tab.

---

# 📁 Project Structure

A minimal project can look like this:

```text
duplicate-current-tab/
│
├── manifest.json
├── background.js
└── README.md
```

Where:

* `manifest.json` defines the Chrome extension.
* `background.js` contains the extension's functionality.
* `README.md` contains the project documentation.

---

# 🧩 Source Code

The core functionality of the extension is contained in the background script:

```js
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "contextMenuOption",
    title: "Duplicate current tab",
    contexts: ["page"],
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "contextMenuOption") {
    if (tab && tab.id) {
      chrome.tabs.duplicate(tab.id);
    }
  }
});
```

The implementation is intentionally small because Chrome already provides the functionality required to duplicate a tab through the `chrome.tabs` API.

---

# 🧠 Code Explanation

## `chrome.runtime.onInstalled`

```js
chrome.runtime.onInstalled.addListener(() => {
```

This registers a listener for the extension's installation event.

Chrome triggers this event when the extension is installed.

It can also be triggered when the extension is updated.

The extension uses this event to create its context-menu item.

---

## Creating the context menu

```js
chrome.contextMenus.create({
  id: "contextMenuOption",
  title: "Duplicate current tab",
  contexts: ["page"],
});
```

This creates a new context-menu item.

### `id`

```js
id: "contextMenuOption"
```

The ID uniquely identifies the menu item.

The ID is later used to determine which menu item the user clicked.

---

### `title`

```js
title: "Duplicate current tab"
```

This is the text displayed to the user in Chrome's context menu.

---

### `contexts`

```js
contexts: ["page"]
```

This determines where the context-menu item is available.

Using `page` means the option is shown when the user right-clicks on a webpage.

It is not intended to be shown for every possible Chrome context-menu target.

---

# 🖱️ Handling the Click

The second part of the extension listens for context-menu clicks:

```js
chrome.contextMenus.onClicked.addListener((info, tab) => {
```

Chrome provides information about:

* the context-menu item that was clicked
* the tab associated with the click

The extension receives these through `info` and `tab`.

---

## Checking the menu item

```js
if (info.menuItemId === "contextMenuOption") {
```

An extension could potentially create multiple context-menu items.

Therefore, the code checks which item was clicked.

Only clicks on:

```text
contextMenuOption
```

should trigger the duplication behavior.

---

## Checking the tab

```js
if (tab && tab.id) {
```

Before attempting to duplicate the tab, the code verifies that a tab object exists and that it has a tab ID.

This prevents the extension from attempting to call the tab duplication API without a valid tab.

---

## Duplicating the tab

```js
chrome.tabs.duplicate(tab.id);
```

This is the actual operation that performs the duplication.

Chrome receives the ID of the selected tab and creates a duplicate of it.

This is the core functionality of the entire extension.

---

# 🔌 Chrome APIs Used

The extension uses a small number of Chrome Extension APIs.

## `chrome.runtime`

Used to listen for extension lifecycle events.

The extension specifically uses:

```js
chrome.runtime.onInstalled
```

---

## `chrome.contextMenus`

Used to add an item to Chrome's right-click context menu.

The extension uses:

```js
chrome.contextMenus.create()
```

and:

```js
chrome.contextMenus.onClicked
```

---

## `chrome.tabs`

Used to duplicate the selected browser tab.

The extension uses:

```js
chrome.tabs.duplicate()
```

---

# 🔐 Permissions

The extension requires the permissions necessary for its Chrome APIs.

A typical Manifest V3 configuration would include:

```json
{
  "manifest_version": 3,
  "name": "Duplicate Current Tab",
  "version": "1.0.0",
  "description": "Duplicate the current tab from the context menu.",
  "permissions": [
    "contextMenus",
    "tabs"
  ],
  "background": {
    "service_worker": "background.js"
  }
}
```

## `contextMenus`

Required to create and manage the context-menu option.

## `tabs`

Used to interact with the selected tab and duplicate it.

> Make sure the permissions in your actual `manifest.json` match the APIs your extension uses. This README documents the code shown above; it does not include a manifest that was not provided.

---

# 🌐 Browser Compatibility

The extension is designed for Chromium-based browsers that support the Chrome Extensions APIs used by the project.

The primary target is:

**Google Chrome**

Other Chromium-based browsers may also support the same APIs, although behavior and extension support can vary between browsers.

---

# 💡 Use Cases

Although the extension is extremely simple, duplicating a tab can be useful in many situations.

### Research

You can duplicate a research page before navigating somewhere else.

For example:

```text
Original tab
    │
    ├── Current article
    │
    └── Duplicate → Use the duplicate for another related search
```

### Comparing pages

Duplicate a page so you can keep the original version open while navigating through another version.

### Development

Developers can duplicate a page when testing different states, URLs, or navigation flows.

### Documentation

Keep one copy of a documentation page open while using another tab to follow links or examples.

### Shopping

Duplicate a product page before opening another product or configuration.

### General browsing

Sometimes you simply want another copy of the current page.

This extension makes that action available without requiring a keyboard shortcut.

---

# ⚠️ Limitations

The extension deliberately has a very narrow scope.

### No popup

There is no browser toolbar popup.

The extension is accessed through the context menu.

### No settings

There are currently no configurable options.

### No custom keyboard shortcut

The extension does not define a keyboard command.

### Page context only

The context-menu item is registered with:

```js
contexts: ["page"]
```

Therefore, the menu item is intended for webpage contexts rather than every possible browser context.

### No advanced tab management

The extension only duplicates the tab.

It does not currently provide controls for:

* moving the duplicated tab
* naming tabs
* closing tabs
* duplicating multiple tabs
* selecting a destination window
* creating tab groups
* pinning tabs
* managing tab history

---

# 🔒 Security & Privacy

This extension is intentionally minimal.

The provided JavaScript code does not:

* make network requests
* communicate with an external server
* collect browsing history
* collect personal information
* inject scripts into webpages
* store user browsing data
* use analytics
* use advertising services
* create user accounts

The extension responds to a user action by asking Chrome to duplicate the selected tab.

Because extensions are ultimately governed by their complete package—including the manifest and any additional files—users should review the complete source repository when evaluating a particular published build.

---

# 🛠️ Development

The project does not require a build system for the code shown here.

There is no need for:

```text
npm install
```

or:

```text
npm run build
```

The JavaScript can be loaded directly by Chrome as part of an unpacked extension.

A simple development workflow is:

```text
Edit code
   ↓
Save files
   ↓
Open chrome://extensions
   ↓
Reload extension
   ↓
Test context menu
   ↓
Repeat
```

---

# 🧪 Testing

A basic manual test can be performed with the following steps.

### Test 1 — Context menu appears

1. Load the extension.
2. Open a normal webpage.
3. Right-click on the page.
4. Verify that **Duplicate current tab** appears.

### Test 2 — Tab duplication

1. Open a webpage.
2. Right-click it.
3. Select **Duplicate current tab**.
4. Verify that another tab containing the duplicated page is created.

### Test 3 — Different pages

Repeat the test with several different websites and verify that the selected tab is the one being duplicated.

### Test 4 — Invalid tab handling

The code checks:

```js
if (tab && tab.id)
```

so it should not attempt to duplicate a tab when Chrome does not provide a valid tab object or ID.

---

# 🐛 Troubleshooting

## "Duplicate current tab" does not appear

Make sure:

1. The extension is enabled.
2. You loaded the correct extension directory.
3. Developer Mode is enabled if you're running it unpacked.
4. The extension has been reloaded after making changes.
5. You are right-clicking within a webpage context.

---

## The extension was updated but the menu is not behaving as expected

Open:

```text
chrome://extensions
```

Find the extension and click the reload button.

Then test the context menu again.

---

## The extension fails to load

Check the errors shown on Chrome's Extensions page.

Common causes include:

* invalid `manifest.json`
* incorrect background script filename
* missing permissions
* JavaScript syntax errors
* incorrect extension directory

---

# 🚀 Possible Improvements

The current implementation is intentionally small, but there are several directions the project could take in the future.

## Keyboard shortcut

A command could be added so users can duplicate the current tab without opening the context menu.

For example:

```text
Ctrl + Shift + D
```

The exact shortcut would need to be chosen carefully to avoid conflicts with existing browser shortcuts.

---

## Toolbar button

A toolbar action could be added to duplicate the active tab with a single click.

---

## Duplicate into a new window

The extension could potentially offer an option to duplicate the current tab into another browser window.

---

## Context-menu submenu

More tab actions could be grouped together:

```text
Tab Tools
├── Duplicate current tab
├── Duplicate into new window
├── Pin duplicate
└── Open duplicate in incognito
```

---

## Customizable menu title

Users could potentially choose their preferred menu label.

For example:

```text
Duplicate tab
```

instead of:

```text
Duplicate current tab
```

---

## Tab placement options

A future version could provide options controlling where the duplicate appears.

For example:

```text
Open duplicate:
○ Next to current tab
○ At the end of the tab strip
○ In a new window
```

---

# 🤝 Contributing

Contributions are welcome.

If you would like to improve the extension:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the extension locally.
5. Commit your changes.
6. Open a pull request.

Example:

```bash
git checkout -b feature/my-improvement
```

After making your changes:

```bash
git add .
git commit -m "Add my improvement"
git push origin feature/my-improvement
```

Then open a pull request.

---

# 📜 License

Add your preferred license here.

For example, if this project uses the MIT License, you can add an MIT `LICENSE` file to the repository and state:

```text
This project is licensed under the MIT License.
See the LICENSE file for details.
```

If you have not chosen a license yet, avoid claiming that the project is MIT-licensed until you actually add that license.

---

# 👤 Author

Created by Jasjit Bansia.

```text
https://github.com/JasjitBansia/Duplicate-Tab
```

# ⭐ Support the Project

If you find this extension useful, consider:

* ⭐ starring the repository
* 🐛 reporting bugs
* 💡 suggesting improvements
* 🔀 submitting pull requests
* 📢 sharing the project

---

# 📌 Summary

**Duplicate Current Tab** is a small Chrome extension that adds one useful action to the browser's context menu.

Instead of navigating through Chrome's UI to duplicate a page, users can simply:

```text
Right-click
    ↓
Duplicate current tab
    ↓
Done
```

The implementation is intentionally minimal and relies on Chrome's built-in extension APIs.

```js
chrome.tabs.duplicate(tab.id);
```

That's the entire idea behind the project: **one action, one context-menu item, no unnecessary complexity.**
