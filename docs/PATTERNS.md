# CollageJs Patterns for AI Generation

This guide shows reusable patterns for generating complex web pages with CollageJs JSON. All examples use seamless nesting via `b` (no `p` keys).

## 1. Page shell

```json
[
  {
    "e": {
      "t": "div",
      "a": { "class": ["page"] },
      "b": [
        { "e": { "t": "header", "a": { "class": ["site-header"] }, "b": [] } },
        { "e": { "t": "main", "a": { "class": ["site-main"] }, "b": [] } },
        { "e": { "t": "footer", "a": { "class": ["site-footer"] }, "b": [] } }
      ]
    }
  }
]
```

## 2. Navigation bar

```json
{
  "e": {
    "t": "nav",
    "a": { "class": ["navbar"] },
    "b": [
      { "e": { "t": "a", "a": { "class": ["brand"], "href": "/" }, "b": "Brand" } },
      {
        "e": {
          "t": "ul",
          "a": { "class": ["nav-links"] },
          "b": [
            { "e": { "t": "li", "a": {}, "b": { "e": { "t": "a", "a": { "href": "/" }, "b": "Home" } } } },
            { "e": { "t": "li", "a": {}, "b": { "e": { "t": "a", "a": { "href": "/about" }, "b": "About" } } } },
            { "e": { "t": "li", "a": {}, "b": { "e": { "t": "a", "a": { "href": "/contact" }, "b": "Contact" } } } }
          ]
        }
      }
    ]
  }
}
```

## 3. Hero section

```json
{
  "e": {
    "t": "section",
    "a": { "class": ["hero"] },
    "b": [
      { "e": { "t": "h1", "a": {}, "b": "Build faster with CollageJs" } },
      { "e": { "t": "p", "a": { "class": ["lead"] }, "b": "Generate complex pages as structured JSON." } },
      {
        "e": {
          "t": "div",
          "a": { "class": ["actions"] },
          "b": [
            { "e": { "t": "a", "a": { "class": ["btn", "btn-primary"], "href": "#get-started" }, "b": "Get started" } },
            { "e": { "t": "a", "a": { "class": ["btn", "btn-secondary"], "href": "#docs" }, "b": "Docs" } }
          ]
        }
      }
    ]
  }
}
```

## 4. Card grid

```json
{
  "e": {
    "t": "section",
    "a": { "class": ["card-grid"] },
    "b": [
      {
        "e": {
          "t": "article",
          "a": { "class": ["card"] },
          "b": [
            { "e": { "t": "h3", "a": { "class": ["card-title"] }, "b": "Card title" } },
            { "e": { "t": "p", "a": { "class": ["card-body"] }, "b": "Card description." } },
            { "e": { "t": "a", "a": { "class": ["card-link"], "href": "#" }, "b": "Read more" } }
          ]
        }
      }
    ]
  }
}
```

To generate many cards, repeat the card element object inside the grid `b` array with different content.

## 5. Form

```json
{
  "e": {
    "t": "form",
    "a": { "class": ["contact-form"], "method": "post", "action": "/submit" },
    "b": [
      {
        "e": {
          "t": "label",
          "a": { "for": "email" },
          "b": "Email"
        }
      },
      {
        "e": {
          "t": "input",
          "a": { "id": "email", "type": "email", "name": "email", "placeholder": "you@example.com", "required": true },
          "b": ""
        }
      },
      {
        "e": {
          "t": "button",
          "a": { "type": "submit", "class": ["btn", "btn-primary"] },
          "b": "Send"
        }
      }
    ]
  }
}
```

## 6. Table

```json
{
  "e": {
    "t": "table",
    "a": { "class": ["data-table"] },
    "b": [
      {
        "e": {
          "t": "thead",
          "a": {},
          "b": [
            {
              "e": {
                "t": "tr",
                "a": {},
                "b": [
                  { "e": { "t": "th", "a": {}, "b": "Name" } },
                  { "e": { "t": "th", "a": {}, "b": "Role" } }
                ]
              }
            }
          ]
        }
      },
      {
        "e": {
          "t": "tbody",
          "a": {},
          "b": [
            {
              "e": {
                "t": "tr",
                "a": {},
                "b": [
                  { "e": { "t": "td", "a": {}, "b": "Ada" } },
                  { "e": { "t": "td", "a": {}, "b": "Engineer" } }
                ]
              }
            }
          ]
        }
      }
    ]
  }
}
```

## 7. Script and style injection

```json
[
  {
    "e": {
      "t": "style",
      "a": {},
      "b": ".card { border: 1px solid #ddd; padding: 16px; border-radius: 8px; }"
    }
  },
  {
    "e": {
      "t": "script",
      "a": { "type": "text/javascript" },
      "b": "console.log('CollageJs page ready');"
    }
  }
]
```

## 8. Composing large pages (AI strategy)

For complex pages, generate **fragments** and assemble them:

1. **Generate fragments** as JSON element objects or arrays: `header`, `hero`, `features`, `footer`.
2. **Validate** each fragment against the schema/rules.
3. **Assemble** into a top-level array or a single root element's `b`.
4. **Render** with `new Collage(targetId, document).paint`.

Example assembly pattern (pseudocode):

```js
const header = { e: { t: "header", a: {}, b: [/*...*/] } };
const main = { e: { t: "main", a: {}, b: [/*...*/] } };
const footer = { e: { t: "footer", a: {}, b: [/*...*/] } };

const page = [
  {
    e: {
      t: "div",
      a: { class: ["page"] },
      b: [header, main, footer]
    }
  }
];
```

## 9. Accessibility checklist

- Use semantic tags (`nav`, `main`, `header`, `footer`, `button`, `label`).
- Provide `alt` for images.
- Use `label` + `for`/`id` for form controls.
- Use `aria_label` / `aria_*` attributes when needed (write as underscores in JSON).
- Ensure interactive controls are real `button`/`a` elements, not clickable `div`s where possible.

## 10. Common mistakes to avoid

| Mistake | Fix |
|---|---|
| Using `p` for normal nesting | Nest children inside `b` |
| Adding IDs to every element | Only add IDs when referenced |
| Top-level object instead of array | Wrap document in `[]` |
| Hyphenated attribute keys written literally as `data-id` in JSON key style inconsistently | Prefer `data_id` (CollageJs converts underscores) or ensure consistent key naming |
| Putting HTML markup inside `b` string expecting parsing | `b` string is set as text; build markup as nested element objects |
| Forgetting `e` wrapper | Every element must be `{ "e": { "t": ..., ... } }` |
