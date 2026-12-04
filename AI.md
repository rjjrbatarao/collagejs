# CollageJs — AI Guide

> This file is a high-signal guide for AI/LLM systems generating CollageJs JSON. For full details, see `docs/`.

## What CollageJs is
CollageJs is a lightweight JSON-to-HTML builder. You describe UI as an array of JSON element objects; CollageJs renders them into a DOM target.

## Canonical element shape
```json
{
  "e": {
    "t": "div",
    "a": { "class": ["container"], "id": "optional-id" },
    "b": "text or child elements"
  }
}
```

### Keys
| Key | Required | Type | Meaning |
|---|---:|---|---|
| `e` | yes | object | Element wrapper |
| `e.t` | yes | string | Valid HTML tag name (`div`, `section`, `h1`, `p`, `img`, `script`, etc.) |
| `e.a` | no | object | HTML attributes. Values: string, number, boolean, or array (arrays are joined with spaces). Underscores in keys become hyphens (`data_id` -> `data-id`, `aria_label` -> `aria-label`). |
| `e.b` | no | string \| number \| boolean \| element \| array | Body/content. String/number/boolean becomes text. Element object or array of element objects becomes nested children. |
| `e.p` | no | string | **Legacy/optional.** Explicit parent DOM id. Do **not** use for normal nesting; nest children inside `b` instead. |

## Golden rule: nest like HTML
**Do not use `p` or generate parent IDs for nesting.** Put children inside the parent's `b`.

```json
[
  {
    "e": {
      "t": "section",
      "a": { "class": "card" },
      "b": [
        { "e": { "t": "h2", "a": {}, "b": "Title" } },
        { "e": { "t": "p", "a": {}, "b": "Body text" } }
      ]
    }
  }
]
```

## When to use `id`
Only add `id` when you need to:
- reference the element later with `rePaint(parent_id, new_data)`
- target it from external JS/CSS
- use anchor links / label `for` / aria relationships

Do **not** add IDs just to make nesting work.

## API
```js
const el = new Collage("targetElementId", jsonArray);
el.paint;                       // render
el.rePaint(newJsonArray);       // replace target's children
el.rePaint("subId", newJson);   // replace a specific element's children
```

Browser global (UMD): `collagejs`. Node/CommonJS: `require('collagejs')` / `module.exports = Collage`.

## Authoring rules for AI
1. **Output valid JSON**. No trailing commas, no comments inside JSON payloads.
2. **Top-level is always an array** of element objects.
3. **Use semantic HTML** where appropriate (`header`, `main`, `section`, `article`, `nav`, `footer`, `button`, etc.).
4. **Nest via `b`**, not via `p`. Mirror the intended DOM tree.
5. **Prefer arrays for class lists**: `"class": ["btn", "btn-primary"]`.
6. **Use underscores for hyphenated attributes**: `data_toggle`, `aria_label`, `aria_haspopup`. CollageJs converts `_` to `-`.
7. **Text goes in `b` as a string**. For mixed text + elements, use an array in `b`.
8. **Script/style content** goes in `b` as a string: `{ "e": { "t": "script", "a": {}, "b": "console.log('hi')" } }`.
9. **Keep IDs unique** when you do use them.
10. **For large pages, compose reusable JSON fragments** (headers, cards, footers) and merge into a final array.

## Minimal complex-page template
```json
[
  {
    "e": {
      "t": "main",
      "a": { "class": ["page"] },
      "b": [
        {
          "e": {
            "t": "header",
            "a": { "class": ["hero"] },
            "b": [
              { "e": { "t": "h1", "a": {}, "b": "Page title" } },
              { "e": { "t": "p", "a": {}, "b": "Subtitle" } }
            ]
          }
        },
        {
          "e": {
            "t": "section",
            "a": { "class": ["content"] },
            "b": [
              { "e": { "t": "p", "a": {}, "b": "Section content" } }
            ]
          }
        }
      ]
    }
  }
]
```

## More docs
- [docs/SCHEMA.md](docs/SCHEMA.md) — detailed schema reference
- [docs/PATTERNS.md](docs/PATTERNS.md) — reusable patterns for complex pages
- [docs/MCP_INTEGRATION.md](docs/MCP_INTEGRATION.md) — planned MCP/API integration contract
- [schema/collage.schema.json](schema/collage.schema.json) — machine-readable JSON Schema
- [examples/](examples/) — runnable examples
