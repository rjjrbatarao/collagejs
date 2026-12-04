class MockElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.tag = tag;
    this.attributes = {};
    this.children = [];
    this._innerText = '';
    this._innerTextSet = false;
    this.parentNode = null;
  }
  setAttribute(k, v) { 
    this.attributes[k] = v; 
    if (k === 'id') register(v, this);
  }
  getAttribute(k) { return this.attributes[k]; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  hasChildNodes() { return this.children.length > 0; }
  get firstChild() { return this.children[0]; }
  removeChild(child) { const i = this.children.indexOf(child); if (i >= 0) this.children.splice(i, 1); child.parentNode = null; return child; }
  set innerText(v) { this._innerText = v; this._innerTextSet = true; }
  get innerText() { return this._innerText; }
  toHTML(indent='') {
    const attrs = Object.entries(this.attributes).map(([k,v])=>` ${k}="${v}"`).join('');
    const inner = this.children.map(c=>c.toHTML(indent+'  ')).join('');
    const text = this._innerTextSet ? this._innerText : '';
    if (inner) return `${indent}<${this.tag}${attrs}>\n${inner}${indent}</${this.tag}>\n`;
    return `${indent}<${this.tag}${attrs}>${text}</${this.tag}>\n`;
  }
}
const registry = {};
function register(id, el) { registry[id] = el; }
global.document = {
  createElement(tag) { return new MockElement(tag); },
  getElementById(id) { return registry[id]; }
};
function makeRoot(id) { const el = new MockElement('div'); el.attributes.id = id; registry[id] = el; return el; }
function reset() { for (const k of Object.keys(registry)) delete registry[k]; }

const Collage = require('./src/index.js');

function run(name, fn) {
  reset();
  try { fn(); } catch(e) { console.log('==='+name+'===\nERROR: ' + e.message + '\n' + e.stack.split('\n').slice(0,3).join('\n')); }
}

// Test 1
run('TEST1', () => {
  makeRoot('root1');
  const c = new Collage('root1', [{e:{t:'div',a:{class:'container'},b:'hello'}}]);
  c.paint;
  console.log('===TEST1==='); console.log(registry['root1'].toHTML());
});

// Test 2: nested via b object
run('TEST2', () => {
  makeRoot('root2');
  const json = [{e:{t:'div',a:{class:'container',id:'div1'},b:{e:{t:'div',a:{class:'m-2 p-2'},b:'nested child'}}}}];
  const c = new Collage('root2', json);
  c.paint;
  console.log('===TEST2==='); console.log(registry['root2'].toHTML());
});

// Test 3: deep nesting with p keys
run('TEST3', () => {
  makeRoot('root3');
  const json = [{e:{t:'div',a:{class:'container',id:'div1'},b:[
    {e:{t:'div',p:'div1',a:{class:'m-1 p-1',id:'div2'},b:[
      {e:{t:'div',p:'div2',a:{},b:'deeply nested element'}}
    ]}},
    {e:{t:'div',p:'div1',a:{class:'m-2 p-2'},b:'another element'}}
  ]}}];
  const c = new Collage('root3', json);
  c.paint;
  console.log('===TEST3==='); console.log(registry['root3'].toHTML());
});

// Test 4: seamless nesting WITHOUT p keys
run('TEST4', () => {
  makeRoot('root4');
  const json = [{e:{t:'div',a:{class:'container',id:'div1'},b:[
    {e:{t:'div',a:{class:'m-1 p-1',id:'div2'},b:[
      {e:{t:'div',a:{},b:'deeply nested element'}}
    ]}},
    {e:{t:'div',a:{class:'m-2 p-2'},b:'another element'}}
  ]}}];
  const c = new Collage('root4', json);
  c.paint;
  console.log('===TEST4==='); console.log(registry['root4'].toHTML());
});
