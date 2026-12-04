class Collage {
  constructor(parent_id, data_object = []) {
    this.parent_orig = parent_id;
    this.data = data_object;
  }

  get paint() {
    this._render(this.parent_orig, this.data);
  }

  /*
    Rebuild element without reload.
    Supports:
      rePaint(new_data)
      rePaint(parent_id, new_data)
  */
  rePaint(parent_id_or_data, maybe_data) {
    let targetId = this.parent_orig;
    let data = parent_id_or_data;
    if (maybe_data !== undefined) {
      targetId = parent_id_or_data;
      data = maybe_data;
    }
    const target = document.getElementById(targetId);
    if (!target) return;
    while (target.hasChildNodes()) {
      target.removeChild(target.firstChild);
    }
    this._render(targetId, data);
  }

  _render(parentId, data) {
    const parentEl = document.getElementById(parentId);
    if (!parentEl) return;
    if (Array.isArray(data)) {
      data.forEach((item) => this._renderItem(item, parentEl));
    } else if (data && typeof data === "object") {
      this._renderItem(data, parentEl);
    }
  }

  _renderItem(item, parentEl) {
    if (!item) return;
    // Support both {e:{...}} wrapper and direct element def for flexibility
    const def = item.e && typeof item.e === "object" ? item.e : item;
    if (!def || !def.t) return;
    this._buildElement(def, parentEl);
  }

  _buildElement(def, parentEl) {
    const el = document.createElement(def.t);

    // Apply attributes
    const attrs = def.a && typeof def.a === "object" ? def.a : {};
    for (const [key, value] of Object.entries(attrs)) {
      if (Array.isArray(value)) {
        el.setAttribute(key, value.join(" "));
      } else if (key.includes("_")) {
        // Support data_xxx -> data-xxx (and other underscore-to-dash attrs)
        el.setAttribute(key.replace(/_/g, "-"), value);
      } else {
        el.setAttribute(key, value);
      }
    }

    // Handle body/content
    this._appendBody(el, def.b);

    // Determine parent: explicit p key takes precedence for backward compatibility
    let target = parentEl;
    if (def.p !== undefined && def.p !== null && def.p !== "") {
      const explicitParent = document.getElementById(def.p);
      if (explicitParent) target = explicitParent;
    }

    target.appendChild(el);
    return el;
  }

  _appendBody(el, body) {
    if (body === undefined || body === null) return;

    if (typeof body === "string" || typeof body === "number" || typeof body === "boolean") {
      el.textContent = String(body);
      return;
    }

    if (Array.isArray(body)) {
      body.forEach((child) => {
        this._appendChildItem(el, child);
      });
      return;
    }

    if (typeof body === "object") {
      this._appendChildItem(el, body);
    }
  }

  _appendChildItem(el, child) {
    if (child === null || child === undefined) return;
    if (typeof child === "string" || typeof child === "number" || typeof child === "boolean") {
      // Append text node for primitive children in arrays
      el.appendChild(document.createTextNode(String(child)));
      return;
    }
    if (typeof child === "object") {
      const def = child.e && typeof child.e === "object" ? child.e : child;
      if (def && def.t) {
        this._buildElement(def, el);
      }
    }
  }
}

module.exports = Collage;
