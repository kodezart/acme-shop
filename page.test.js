import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homePage } from './page.js';
import { listProducts } from './products.js';

test('the products are listed cheapest first', () => {
  assert.deepEqual(listProducts().map((p) => p.name), ['Anvil', 'Giant magnet', 'Rocket skates']);
});

test('the home page shows a greeting and every product', () => {
  const html = homePage();
  assert.match(html, /<h1>.+<\/h1>/);
  assert.ok(html.includes('<h1>Hello, Acme</h1>'));
  for (const p of listProducts()) assert.ok(html.includes(p.name));
});
