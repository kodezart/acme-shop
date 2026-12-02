import { greeting } from './greeting.js';
import { listProducts } from './products.js';

// The home page as HTML.
export function homePage() {
  const items = listProducts()
    .map((p) => `<li>${p.name} - $${p.price}</li>`)
    .join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acme</title></head><body><h1>${greeting()}</h1><ul>${items}</ul></body></html>`;
}
