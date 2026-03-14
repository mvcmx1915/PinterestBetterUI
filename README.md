# Pinterest Compact Header

> Chrome extension that collapses the bulky profile header on Pinterest into a slim navigation bar.

## What it does

On pages like `_pins`, `_boards`, and `_collages`, Pinterest shows a large header with a title block and extra UI. This extension compresses it into a compact 52 px row — giving you more space for your actual content.

A small floating button (bottom-right corner) lets you toggle between compact and original view at any time.

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the extension folder
5. Open Pinterest — the button appears automatically on board/pin pages

## Files

```
extension/
├── manifest.json   # Extension manifest (MV3)
└── content.js      # All logic and injected styles
```

## Compatibility

Manifest V3 · Chrome 88+
