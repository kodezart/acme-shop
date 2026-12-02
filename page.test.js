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

test('the home page lists each product as a card with its name and price, cheapest first', () => {
  const html = homePage();
  const items = [...html.matchAll(/<li>(.*?)<\/li>/g)].map((m) => m[1]);
  assert.deepEqual(items, listProducts().map((p) => `<span>${p.name}</span><span>$${p.price}</span>`));
});

test('the home page style sets a centred column with the price on the right in the accent colour', () => {
  const css = styleOf(homePage());
  const body = rule(css, 'body');
  assert.match(body, /font-family:\s*system-ui/);
  assert.match(body, /max-width:\s*40rem/);
  assert.match(body, /margin:\s*0 auto/);
  assert.match(body, /background:\s*var\(--page-bg\)/);
  assert.match(body, /color:\s*var\(--text\)/);
  assert.match(rule(css, 'li'), /display:\s*flex/);
  assert.match(rule(css, 'li'), /justify-content:\s*space-between/);
  assert.match(rule(css, 'li span:last-child'), /color:\s*var\(--accent\)/);
});

test('the cards are flat and sharp-edged', () => {
  const css = styleOf(homePage());
  const li = rule(css, 'li');
  assert.match(li, /background:\s*var\(--card-bg\)/);
  assert.match(li, /border:\s*1px solid var\(--accent\)/);
  assert.match(li, /padding:\s*1rem/);
  assert.match(rule(css, 'ul'), /display:\s*grid/);
  assert.match(rule(css, 'ul'), /gap:\s*1rem/);
  assert.doesNotMatch(css, /border-radius|box-shadow|text-shadow|gradient|url\(/);
});

test('the product list declares role="list" so Safari still exposes it as a list', () => {
  assert.match(homePage(), /<ul[^>]*\srole="list"[\s>]/);
});
