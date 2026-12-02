import { greeting } from './greeting.js';
import { listProducts } from './products.js';

// The home page as HTML.
export function homePage() {
  const items = listProducts()
    .map((p) => `<li><span>${p.name}</span><span>$${p.price}</span></li>`)
    .join('');
  const styles = `:root { --page-bg: #FBF4E8; --card-bg: #FFFFFF; --text: #2A1F14; --accent: #B8321A; }
body { font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; background: var(--page-bg); color: var(--text); max-width: 40rem; margin: 0 auto; padding: 1rem; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 1rem; }
li { display: flex; justify-content: space-between; background: var(--card-bg); border: 1px solid var(--accent); padding: 1rem; }
li span:last-child { color: var(--accent); }`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Acme</title><style>${styles}</style></head><body><h1>${greeting()}</h1><ul role="list">${items}</ul></body></html>`;
}
