# `src/` — CollageJs Source

This folder contains the CollageJs source code.

## Files

- `index.js` — Core library implementation. Exports the `Collage` class (CommonJS `module.exports = Collage`).

## Core behavior

- **Input:** a target DOM element id and a CollageJs JSON document (array of element objects).
- **Output:** rendered DOM elements appended into the target.
- **Nesting:** seamless/hierarchical via `b`. Children inside `b` render inside their structural parent, like HTML.
- **Legacy compatibility:** optional `p` key appends an element to an explicit parent id.

## Public API

```js
const collage = new Collage(parentId, dataArray);
collage.paint;                    // render
collage.rePaint(newDataArray);    // clear target and render new data
collage.rePaint(parentId, data);  // clear specific element and render new data
```

## Build

From repo root:

```bash
npm install
npm run build
```

Webpack builds `src/index.js` into `dist/collagejs.js` as a UMD library named `collagejs`.
