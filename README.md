# CollageJs
An **AI-first HTML generator** and lightweight (~2 KB) JSON-to-frontend builder. CollageJs renders arrays of JSON objects into HTML elements in real time, giving AI agents a structured format for creating and updating interfaces.

Its compact keys and reusable JSON structure can help reduce tokens in AI workflows compared with more verbose representations. Actual savings depend on the content, formatting, and tokenizer.

## About
Collagejs builds web frontend from a defined array of JSON objects. The JSON object can be sourced from a static `.json` file, a database (MongoDB, Firebase), or an API returning JSON. Collagejs also enables you to serve elements of the HTML from several different servers — it could be from a CDN or APIs with JSON responses. Collagejs was created to support development of embedded web pages for microcontrollers, serving as a JSON-to-HTML bridge.

## Uses
Plugin system · DOM manipulation via JSON · Website builder · Island architecture · Zero-touch dynamic website

## Demo
You can open DevTools to see the actual code.
https://rjjrbatarao.github.io/collagejs/examples/browser/

## Use Cases
* Updating the user interface based on server API responses (SSR)
* Presenting frontend straight from a database like MongoDB or Firebase
* Dynamic injection and execution of JavaScript functions
* HTML elements can be served from multiple hosts or servers
* You can re-update a specific element based on user interaction like click or input changes
* Template engine alternative and cross-platform because it's just JSON objects
* Lazy loading can be implemented per Collagejs element
* Collagejs elements can be rendered one by one respectively
* On-demand rendering of a Collage element like when the user scrolls or changes tab

## Usage
You can check the `examples/` folder for browser or node usage.
```html
<link rel="stylesheet" href="./bootstrap.min.css" />
<body>
  <div id="element"></div>
  <div id="element2"></div>
  <script src="./collagejs.js"></script>
  <script>
    const Collage = collagejs;
    var json = [
      {
        e: {
          t: "div",
          a: {
            class: ["container", "m-4", "p-4", "text-danger"],
            style: "background-color:yellow;",
          },
          b: "No need to add an id attribute when you don't need to reference this element later",
        },
      },
    ];
    let el = new Collage("element", json);
    let el2 = new Collage("element2", json); // json can be the result of an axios or mongodb request
    el.paint;
    el2.paint;
  </script>
</body>
```

## Basic JSON Structure of an Element
Basic Collagejs element structure. You can add more element objects to the array.
```javascript
[
  {
    e: {
      t: "div",
      a: { class: ["container", "mb-2"], style: "background-color:red" },
      b: "this is body text or can be another element object"
    }
  }
]
```
Which will be converted to:
```html
<div class="container mb-2" style="background-color:red">
  this is body text or can be another element object
</div>
```

## Object Definition
```
e - element  - object whose value is composed of keys t, a, and b
t - tag      - any valid HTML tag, e.g. div, span, ul, script, etc.
a - attribute - object with any valid HTML attribute as key.
                Attributes with hyphens can be written with underscores, e.g. data-xxx as data_xxx.
                Any attribute requiring multiple values can be an array or a single string,
                e.g. class: ["container","mb-2"] or class: "container mb-2"
b - body     - string, number, or an element object / array of element objects for nesting
p - parent   - (optional, legacy) element id where this element will appear as a child.
                Not needed for normal nesting — nest children inside b instead.
```

## Nesting
Elements nest seamlessly, just like HTML. Put child elements inside the parent's `b` key — as a single element object or as an array of element objects. There is no need to assign IDs or use `p` for parenting.

```javascript
let json = [
  {
    e: {
      t: "div",
      a: { class: "container" },
      b: [
        {
          e: {
            t: "div",
            a: { class: "m-1 p-1" },
            b: [
              {
                e: {
                  t: "div",
                  a: {},
                  b: "deeply nested element"
                }
              }
            ]
          }
        },
        {
          e: {
            t: "div",
            a: { class: "m-2 p-2" },
            b: "This is another element"
          }
        }
      ]
    }
  }
];
```

This renders as:
```html
<div class="container">
  <div class="m-1 p-1">
    <div>deeply nested element</div>
  </div>
  <div class="m-2 p-2">This is another element</div>
</div>
```

You can nest as deeply as you need, following the same HTML hierarchy.

### Backward compatibility: `p` key
For backward compatibility, the optional `p` key is still supported. If provided, the element is appended to the DOM element with that ID instead of its structural parent. New code should prefer seamless nesting inside `b`.

```javascript
// Legacy style (still supported)
{
  e: {
    t: "div",
    p: "someParentId",
    a: { class: "child" },
    b: "appended to #someParentId"
  }
}
```

## JavaScript Functions
You can also create a script element with functions as a string `b` value. It will be executed when the DOM finishes building the element.
```javascript
[
  {
    e: {
      t: "script",
      a: {
        type: "text/javascript",
      },
      b: "alert('This is a script element with an alert function in body');",
    },
  },
]
```

## Notes
* The top-level JSON is an array of element objects.
* Nest children by placing element objects inside `b` (single object or array). This mirrors HTML structure — no `p` or parent IDs required.
* Add an `id` attribute only when you need to reference an element later (e.g. for `rePaint(parent_id, new_data)`, DOM queries, or external scripts).
* The optional `p` key is supported for backward compatibility but is not recommended for new code.
* Attribute names containing underscores are converted to hyphens (e.g. `data_toggle` -> `data-toggle`, `aria_label` -> `aria-label`).

## Methods and Getters
* `paint` - getter, builds the element on the HTML document.
* `rePaint(new_json)` - method, replaces the element's children with the new JSON object.
* `rePaint(parent_id, new_json)` - method, replaces the children of a specific element (by id) with the new JSON object.

## AI / LLM Documentation

CollageJs is designed to be AI-friendly for generating complex web pages from structured JSON.

- [AI.md](AI.md) — High-signal authoring guide for LLMs (start here)
- [docs/SCHEMA.md](docs/SCHEMA.md) — Detailed schema reference
- [docs/PATTERNS.md](docs/PATTERNS.md) — Reusable composition patterns
- [schema/collage.schema.json](schema/collage.schema.json) — Machine-readable JSON Schema (draft-07)
- Folder READMEs: [src/README.md](src/README.md), [examples/README.md](examples/README.md), [docs/README.md](docs/README.md), [schema/README.md](schema/README.md)

## MCP Integration

A reference MCP server implementation is available in the workspace at [`../collagejs-mcp`](../collagejs-mcp). It lets AI agents (e.g. Claude) generate/render CollageJs pages through MCP tool calls and receive addressable artifact URLs:

```json
{
  "html_url": "http://localhost:3000/pages/<signed-id>.html",
  "collage_url": "http://localhost:3000/pages/<signed-id>.json"
}
```

See [docs/MCP_INTEGRATION.md](docs/MCP_INTEGRATION.md) for the contract/spec, and [`../collagejs-mcp/README.md`](../collagejs-mcp/README.md) for setup and MCP client configuration.

## Todo
* Options for element placement before/after
* Options for element binding instead of just id like classname etc.
* Option for adding elements dynamically like link or script on document head
* More use cases and examples
* HTML to Collagejs JSON object converter
* Separate `collagejs-mcp` package implementing the planned MCP/API contract

## Related projects
```
https://github.com/moappi/json2html
```

## License
MIT License

Copyright (c) 2022 collagejs

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
