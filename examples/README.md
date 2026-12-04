# Examples

This folder contains runnable CollageJs examples.

## Browser

`browser/index.html` demonstrates rendering a Bootstrap-style page using seamless nested CollageJs JSON. Open it in a browser (with the accompanying assets in the same folder).

Key point: children are nested inside `b`, no `p` parent IDs required.

## Drag & Drop (Dynamic JSON Editing)

`drag-drop/index.html` demonstrates drag-and-drop editing where UI moves update the CollageJs JSON dynamically. On each drop, the example mutates the JSON tree (remove/insert node), calls `rePaint(...)`, and shows the live updated JSON.

## Node

`node/example.js` shows the CollageJs JSON structure in a Node context. CollageJs renders to the DOM, so actual rendering in Node requires a DOM implementation such as `jsdom`.

## AI-ready example

- `complex-page.json` — A full page example (hero, features grid, contact form, footer) using seamless nesting. Useful as a reference for AI/LLM generation and schema validation.

## Building/copying dist

From repo root:

```bash
npm run build:browser  # builds dist and copies to examples/browser
npm run build:node     # builds dist and copies to examples/node
```
