import { greeting } from './greeting.js';
import { listProducts } from './products.js';

// The home page as HTML.
export function homePage() {
  const items = listProducts()
    .map((p) => `<li>${p.name} - $${p.price}</li>`)
    .join('');
  const styles = `:root { --page-bg: #FBF4E8; --card-bg: #FFFFFF; --text: #2A1F14; --accent: #B8321A; }`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acme</title><style>${styles}</style></head><body><h1>${greeting()}</h1><ul>${items}</ul></body></html>`;
}
