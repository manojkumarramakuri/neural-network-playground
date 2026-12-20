// Run with Node.js 18+: node --test tests/generalization.test.js
// Execute the page's real script with a small DOM/canvas test double.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];

function playground() {
  const values = { samples: '80', dataset: 'xor', activation: 'relu',
    split: '70', lr: '0.03', epochs: '10', neurons: '8' };
  const elements = new Map();
  function element(id) {
    if (!elements.has(id)) {
      const strokes = [];
      const ctx = {
        strokes, clearRect() { strokes.length = 0; },
        stroke() { strokes.push(this.strokeStyle); },
        setTransform() {}, fillRect() {}, beginPath() {}, moveTo() {},
        lineTo() {}, arc() {}, fill() {}, fillText() {}
      };
      elements.set(id, {
        value: values[id] || '',
        textContent: id === 'explain' ? html.match(/id="explain">([^<]*)</)[1] : '',
        innerHTML: '', style: {},
        appendChild() {}, getContext() { return ctx; },
        getBoundingClientRect() { return { width: 100, height: 100 }; }
      });
    }
    return elements.get(id);
  }
  vm.runInNewContext(script, { document: {
    getElementById: element, createElement: () => ({ style: {} })
  }, window: { devicePixelRatio: 1, addEventListener() {} } });
  return element;
}

test('generalization chart draws both training and test accuracy', () => {
  const el = playground();
  el('train').onclick();
  const strokes = el('accChart').getContext().strokes;
  assert.ok(strokes.includes('#45e5d0'), 'training accuracy line is missing');
  assert.ok(strokes.includes('#ff6e9f'), 'test accuracy line is missing');
  assert.match(el('accuracy').textContent, /%$/);
  assert.equal(el('epoch').textContent, 10);
});

test('reset clears both accuracy lines and the previous experiment explanation', () => {
  const el = playground();
  const initial = el('explain').textContent;
  el('train').onclick();
  assert.notEqual(el('explain').textContent, initial);
  el('reset').onclick();
  assert.equal(el('explain').textContent, initial);
  assert.equal(el('accuracy').textContent, '—');
  assert.equal(el('epoch').textContent, 0);
  const strokes = el('accChart').getContext().strokes;
  assert.ok(!strokes.includes('#45e5d0') && !strokes.includes('#ff6e9f'));
});
