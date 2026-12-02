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

test('the home page declares its language', () => {
  assert.match(homePage(), /<html[^>]*\slang="en"[\s>]/);
});

test('the home page declares a device-width viewport', () => {
  assert.match(homePage(), /<head>[\s\S]*<meta name="viewport" content="width=device-width, initial-scale=1">[\s\S]*<\/head>/);
});

const palette = { '--page-bg': '#FBF4E8', '--card-bg': '#FFFFFF', '--text': '#2A1F14', '--accent': '#B8321A' };
const styleOf = (html) => html.match(/<head>[\s\S]*?<style>([\s\S]*?)<\/style>[\s\S]*?<\/head>/)[1];
const rule = (css, selector) => css.split('}').map((r) => r.split('{')).find(([s]) => s.trim() === selector)?.[1] ?? '';

test('the home page declares the palette once, on :root in the head style', () => {
  const html = homePage();
  assert.equal(html.split('<style>').length, 2);
  const css = styleOf(html);
  const root = rule(css, ':root');
  for (const [prop, hex] of Object.entries(palette)) assert.match(root, new RegExp(`${prop}:\\s*${hex}\\s*;`));
  assert.doesNotMatch(css.replace(/:root\s*\{[^}]*\}/, ''), /#|rgb|hsl/);
});
