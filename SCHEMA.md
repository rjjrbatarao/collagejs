# CollageJs Schema Reference

This document describes the CollageJs JSON format in detail. For a machine-readable schema, see [`schema/collage.schema.json`](../schema/collage.schema.json).

## Document

A CollageJs document is a **JSON array** of element objects.

```json
[
  { "e": { "t": "div", "a": {}, "b": "Hello" } },
  { "e": { "t": "div", "a": {}, "b": "World" } }
]
```

Top-level array elements are rendered in order into the target container.

## Element object

Each element is wrapped in an `e` key:

```json
{
  "e": {
    "t": "tag-name",
    "a": { },
    "b": "...",
    "p": "optional-parent-id"
  }
}
```

### `e` (required)
Object. The element wrapper. Must contain at least `t`.

### `t` (required)
String. Any valid HTML tag name.

Examples: `div`, `span`, `p`, `a`, `img`, `section`, `main`, `nav`, `header`, `footer`, `button`, `input`, `form`, `table`, `script`, `style`.

### `a` (optional)
Object. HTML attributes.

| Value type | Behavior | Example |
|---|---|---|
| string | Set as attribute value | `"href": "#"` |
| number | Set as attribute value | `"tabindex": 0` |
| boolean | Set as attribute value | `"disabled": true` |
| array | Joined with spaces | `"class": ["btn", "btn-primary"]` -> `class="btn btn-primary"` |

**Underscore-to-hyphen:** attribute keys containing `_` are converted to `-` during rendering. This allows JSON-friendly keys for hyphenated attributes.

| JSON key | Rendered attribute |
|---|---|
| `data_id` | `data-id` |
| `data_toggle` | `data-toggle` |
| `aria_label` | `aria-label` |
| `aria_haspopup` | `aria-haspopup` |

### `b` (optional)
Body/content. Determines what goes inside the element.

| Value type | Behavior |
|---|---|
| string | Set as element text (`innerText`) |
| number | Converted to string, set as text |
| boolean | Converted to string, set as text |
| element object (`{ "e": { ... } }`) | Rendered as a nested child element |
| array | Each item rendered in order; element objects become children, primitives become text nodes |

**Single child:**
```json
{
  "e": {
    "t": "div",
    "a": { "class": "wrapper" },
    "b": {
      "e": { "t": "p", "a": {}, "b": "Child paragraph" }
    }
  }
}
```

**Multiple children:**
```json
{
  "e": {
    "t": "ul",
    "a": { "class": "list" },
    "b": [
      { "e": { "t": "li", "a": {}, "b": "One" } },
      { "e": { "t": "li", "a": {}, "b": "Two" } }
    ]
  }
}
```

**Deep nesting (seamless, no IDs needed):**
```json
{
  "e": {
    "t": "div",
    "a": { "class": "card" },
    "b": [
      {
        "e": {
          "t": "div",
          "a": { "class": "card-body" },
          "b": [
            { "e": { "t": "h3", "a": {}, "b": "Title" } },
            {
              "e": {
                "t": "p",
                "a": { "class": "card-text" },
                "b": "Description"
              }
            }
          ]
        }
      }
    ]
  }
}
```

### `p` (optional, legacy)
String. Explicit parent DOM element ID. If present and the target element exists, the element is appended to that target instead of its structural parent.

**Not recommended for new documents.** Use seamless nesting via `b`. This field exists for backward compatibility.

## Rendering rules

1. Top-level array items are rendered in order into the container passed to `new Collage(containerId, data)`.
2. Each element is created with `document.createElement(t)`.
3. Attributes in `a` are applied. Array attribute values are joined with `" "`. Keys containing `_` are converted to `-`.
4. Body `b` is processed:
   - primitive -> `innerText`
   - element object -> recursively built and appended
   - array -> each item processed in order
5. If `p` is set and resolves to an existing DOM element, the element is appended there; otherwise it is appended to its structural parent.
6. `paint` renders into the constructor's target. `rePaint(new_data)` clears and re-renders. `rePaint(parent_id, new_data)` clears and re-renders into a specific element.

## Validation checklist (for AI generators)

- [ ] Output is a JSON array at the top level.
- [ ] Every element has an `e` object with a string `t`.
- [ ] Children are nested inside `b`, not wired with `p`.
- [ ] IDs are unique when present.
- [ ] Attribute keys use underscores for hyphens (`data_x`, `aria_x`).
- [ ] Class values are arrays or strings.
- [ ] No trailing commas / comments in JSON payload.
- [ ] Script content is a string in `b` of a `script` tag.
