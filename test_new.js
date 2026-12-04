class MockElement {
  constructor(tag) {
    this.tagName = tag.toUpperCase();
    this.tag = tag;
    this.attributes = {};
    this.children = [];
    this._innerText = '';
    this._innerTextSet = false;
    this.parentNode = null;
    this.nodeType = 1;
  }
  setAttribute(k, v) { this.attributes[k] = v; if (k === 'id') register(v, this); }
  getAttribute(k) { return this.attributes[k]; }
  appendChild(child) { child.parentNode = this; this.children.push(child); return child; }
  hasChildNodes() { return this.children.length > 0; }
  get firstChild() { return this.children[0]; }
  removeChild(child) { const i = this.children.indexOf(child); if (i >= 0) this.children.splice(i, 1); child.parentNode = null; return child; }
  set innerText(v) { this._innerText = v; this._innerTextSet = true; /* in real DOM setting innerText clears children */ this.children = []; }
  get innerText() { return this._innerText; }
  toHTML(indent='') {
    const attrs = Object.entries(this.attributes).map(([k,v])=>` ${k}="${v}"`).join('');
    const inner = this.children.map(c=>c.nodeType===3 ? c.text : c.toHTML(indent+'  ')).join('');
    const text = this._innerTextSet ? this._innerText : '';
    if (inner) return `${indent}<${this.tag}${attrs}>\n${inner}${indent}</${this.tag}>\n`;
    return `${indent}<${this.tag}${attrs}>${text}</${this.tag}>\n`;
  }
}
class MockText { constructor(text){ this.text=String(text); this.nodeType=3; this.parentNode=null; } }
const registry = {};
function register(id, el) { registry[id] = el; }
global.document = {
  createElement(tag) { return new MockElement(tag); },
  createTextNode(text) { return new MockText(text); },
  getElementById(id) { return registry[id]; }
};
function makeRoot(id) { const el = new MockElement('div'); el.attributes.id = id; registry[id] = el; return el; }
function reset() { for (const k of Object.keys(registry)) delete registry[k]; delete require.cache[require.resolve('./src/index.js')]; }

function run(name, fn) {
  reset();
  const Collage = require('./src/index.js');
  try { fn(Collage); } catch(e) { console.log('==='+name+' ERROR===\n' + e.message + '\n' + e.stack.split('\n').slice(0,4).join('\n')); }
}

run('TEST1', (Collage) => {
  makeRoot('root1');
  new Collage('root1', [{e:{t:'div',a:{class:'container'},b:'hello'}}]).paint;
  console.log('===TEST1==='); console.log(registry['root1'].toHTML());
});

run('TEST2', (Collage) => {
  makeRoot('root2');
  const json = [{e:{t:'div',a:{class:'container',id:'div1'},b:{e:{t:'div',a:{class:'m-2 p-2'},b:'nested child'}}}}];
  new Collage('root2', json).paint;
  console.log('===TEST2==='); console.log(registry['root2'].toHTML());
});

run('TEST3_p_compat', (Collage) => {
  makeRoot('root3');
  const json = [{e:{t:'div',a:{class:'container',id:'div1'},b:[
    {e:{t:'div',p:'div1',a:{class:'m-1 p-1',id:'div2'},b:[
      {e:{t:'div',p:'div2',a:{},b:'deeply nested element'}}
    ]}},
    {e:{t:'div',p:'div1',a:{class:'m-2 p-2'},b:'another element'}}
  ]}}];
  new Collage('root3', json).paint;
  console.log('===TEST3==='); console.log(registry['root3'].toHTML());
});

run('TEST4_seamless', (Collage) => {
  makeRoot('root4');
  const json = [{e:{t:'div',a:{class:'container'},b:[
    {e:{t:'div',a:{class:'m-1 p-1'},b:[
      {e:{t:'div',a:{},b:'deeply nested element'}}
    ]}},
    {e:{t:'div',a:{class:'m-2 p-2'},b:'another element'}}
  ]}}];
  new Collage('root4', json).paint;
  console.log('===TEST4==='); console.log(registry['root4'].toHTML());
});

run('TEST5_repaint', (Collage) => {
  makeRoot('root5');
  const c = new Collage('root5', [{e:{t:'p',a:{},b:'old'}}]);
  c.paint;
  c.rePaint([{e:{t:'p',a:{},b:'new'}}]);
  console.log('===TEST5==='); console.log(registry['root5'].toHTML());
});

run('TEST6_repaint_parent', (Collage) => {
  makeRoot('root6');
  const c = new Collage('root6', [{e:{t:'div',a:{id:'target'},b:'old'}}]);
  c.paint;
  c.rePaint('target', [{e:{t:'span',a:{},b:'replaced'}}]);
  console.log('===TEST6==='); console.log(registry['root6'].toHTML());
});

run('TEST7_attrs', (Collage) => {
  makeRoot('root7');
  const json = [{e:{t:'button',a:{class:['btn','btn-primary'],data_toggle:'collapse',aria_label:'Toggle'},b:'Go'}}];
  new Collage('root7', json).paint;
  console.log('===TEST7==='); console.log(registry['root7'].toHTML());
});
