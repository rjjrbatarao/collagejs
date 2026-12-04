# CollageJs MCP / API Integration (Planned)

This document describes a **planned** separate MCP (Model Context Protocol) library for CollageJs. The goal is to let AI agents (Claude, ChatGPT, etc.) generate CollageJs JSON, render it to HTML, and retrieve both artifacts via stable URLs.

> **Status:** Reference implementation available in [`collagejs-mcp/`](../../collagejs-mcp) (workspace sibling package). This document remains the contract/spec; the core `collagejs` library stays focused on JSON->HTML rendering.

## Goals

- **AI-first generation:** LLMs generate CollageJs JSON using the schema and patterns in this repo.
- **Render service:** A server renders CollageJs JSON to HTML.
- **Addressable artifacts:** The API returns URLs for both the rendered HTML and the source CollageJs JSON.
- **MCP-compatible:** Expose tools over MCP so AI clients can call them directly.

## Proposed API response contract

When an AI/client requests page generation or rendering, the service returns:

```json
{
  "html_url": "http://localhost:3000/pages/<signed-id>.html",
  "collage_url": "http://localhost:3000/pages/<signed-id>.json"
}
```

### Field semantics

| Field | Type | Description |
|---|---|---|
| `html_url` | string (URL) | URL to the rendered HTML output. |
| `collage_url` | string (URL) | URL to the CollageJs JSON source that produced the HTML. |

### Notes
- URLs should be fully qualified (`http://` or `https://`).
- The `<signed-id>` / signature portion should be unguessable (e.g. UUID, HMAC-signed token, or content hash) to prevent enumeration.
- The service may also return metadata such as `id`, `created_at`, `expires_at`, or `content_hash`.

### Extended response (recommended)

```json
{
  "id": "pg_01J...",
  "html_url": "https://example.com/pages/pg_01J....html",
  "collage_url": "https://example.com/pages/pg_01J....json",
  "created_at": "2026-11-25T12:00:00Z",
  "expires_at": "2026-11-26T12:00:00Z"
}
```

## Proposed MCP tools

The MCP server should expose tools that are easy for LLMs to discover and call.

### `collage_get_schema`
Returns the CollageJs JSON schema and authoring rules.

**Input:** none  
**Output:** schema JSON + concise rules (can reference `schema/collage.schema.json`).

### `collage_validate`
Validates a CollageJs JSON document.

**Input:**
```json
{ "collage": [ /* CollageJs document */ ] }
```

**Output:**
```json
{ "valid": true, "errors": [] }
```

### `collage_json_to_html`
Converts CollageJs JSON to HTML without storing artifacts.

**Input:**
```json
{
  "collage": [ /* CollageJs document */ ],
  "title": "Optional page title",
  "wrap_html_document": true
}
```

**Output:**
```json
{ "html": "<!DOCTYPE html>..." }
```

### `collage_html_to_json`
Converts HTML to CollageJs JSON (seamless `b` nesting).

**Input:**
```json
{
  "html": "<div class=\"card\"><h2>Hello</h2></div>",
  "mode": "auto"
}
```

**Output:**
```json
{
  "collage": [ /* CollageJs document */ ],
  "valid": true,
  "errors": []
}
```

### `collage_render`
Renders CollageJs JSON to HTML and stores both artifacts.

**Input:**
```json
{
  "collage": [ /* CollageJs document */ ],
  "options": {
    "title": "Optional page title",
    "wrap_html_document": true
  }
}
```

**Output:**
```json
{
  "html_url": "https://example.com/pages/<signed-id>.html",
  "collage_url": "https://example.com/pages/<signed-id>.json"
}
```

### `collage_generate_page` (optional, higher-level)
Accepts a structured page brief, generates CollageJs JSON via an LLM/template pipeline, validates, renders, and returns URLs.

**Input:**
```json
{
  "brief": "Landing page for a coffee shop with hero, menu cards, and contact form",
  "style": "clean, modern",
  "options": { "wrap_html_document": true }
}
```

**Output:**
```json
{
  "html_url": "https://example.com/pages/<signed-id>.html",
  "collage_url": "https://example.com/pages/<signed-id>.json",
  "collage": [ /* generated CollageJs JSON */ ]
}
```

## Rendering pipeline (recommended)

1. **Receive** CollageJs JSON.
2. **Validate** against `schema/collage.schema.json` and semantic rules (unique IDs, allowed tags if sandboxed, etc.).
3. **Render** JSON -> HTML.
   - Server-side: use a DOM implementation (e.g. jsdom) or a deterministic renderer that mirrors CollageJs behavior.
   - Ensure rendering matches the core library semantics (`b` nesting, attribute joining, `_` -> `-`).
4. **Store** artifacts (object storage, DB, or filesystem) with signed/unguessable IDs.
5. **Return** `{ html_url, collage_url }`.

## Security considerations

- **Sanitize or sandbox script/style content** if rendering untrusted AI/user input. Raw `<script>` in `b` is executable by design in CollageJs; an MCP service should have an explicit policy.
- **Allowlist tags/attributes** for untrusted contexts (or run in a sandboxed iframe).
- **Authenticate MCP callers** and rate-limit generation endpoints.
- **Sign URLs / set expiry** for generated artifacts.
- **Content-size limits** to prevent abuse.

## Suggested separate package layout

```
collagejs-mcp/
  README.md
  package.json
  src/
    server.ts          # MCP server entry
    tools/
      getSchema.ts
      validate.ts
      render.ts
    render/
      renderCollage.ts # DOM/render implementation
    storage/
      store.ts         # artifact storage + signed URL generation
  schema/              # copy or reference collage.schema.json
```

## Compatibility contract with core CollageJs

The MCP/renderer must stay compatible with core CollageJs semantics:
- Top-level array document.
- Element shape `{ e: { t, a?, b?, p? } }`.
- Seamless nesting via `b` (primary).
- `p` supported as legacy/optional.
- Attribute arrays joined by spaces.
- Attribute keys with `_` converted to `-`.

Use the schema and examples in this repository as the source of truth for the document format.
