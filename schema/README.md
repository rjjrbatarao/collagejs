# Schema

- `collage.schema.json` — JSON Schema (draft-07) for a CollageJs document.

A CollageJs document is a top-level array of element wrappers:

```json
[{ "e": { "t": "div", "a": {}, "b": "..." } }]
```

Use this schema for validation, tooling, and AI-constrained generation.
