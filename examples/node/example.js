const Collage = require("./collagejs.js");

// Note: CollageJs renders to the DOM (document.getElementById/createElement).
// In Node, use a DOM implementation like jsdom to provide document.
// This example shows the seamless nested JSON structure.

const json = [
  {
    e: {
      t: "div",
      a: { class: "container" },
      b: [
        {
          e: {
            t: "h1",
            a: {},
            b: "Hello from CollageJs"
          }
        },
        {
          e: {
            t: "div",
            a: { class: "content" },
            b: [
              { e: { t: "p", a: {}, b: "Seamless nesting - no p or parent IDs needed." } },
              { e: { t: "p", a: {}, b: "Children nest inside b, just like HTML." } }
            ]
          }
        }
      ]
    }
  }
];

console.log("CollageJs loaded:", typeof Collage);
console.log("Example JSON structure:", JSON.stringify(json, null, 2));
