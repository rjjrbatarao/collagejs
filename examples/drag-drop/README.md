# CollageJs Drag & Drop JSON Editor

This example demonstrates **dynamic CollageJs JSON editing via drag and drop**.

## What it shows

- A CollageJs JSON tree is rendered into the canvas with `new Collage(...).paint` / `rePaint(...)`.
- Every rendered element is draggable.
- On drop, the example:
  1. Locates the dragged node and drop target in the CollageJs JSON tree.
  2. Removes the dragged node from its old location.
  3. Inserts it **before**, **after**, or **inside** the target (based on drop position: top/bottom/left/right edges = sibling reorder, middle = nest inside).
  4. Re-renders with `rePaint(...)` and updates the live JSON panel.
- **Add Row / Add Column** creates flex containers so elements can be moved into row or column layouts.
- **Double-click text** to edit it inline; on save (Enter/blur) the CollageJs JSON `b` value is updated and the view re-renders.

This keeps the **CollageJs JSON as the source of truth**: UI drag/drop and text edits mutate the JSON, then CollageJs renders the updated JSON.

## Run

Open `index.html` in a browser. For best results, serve the folder with a local static server:

```bash
cd examples/drag-drop
python3 -m http.server 8080
# open http://localhost:8080
```

## Files

- `index.html` - drag/drop UI + JSON mutation logic
- `collagejs.js` - CollageJs browser bundle
