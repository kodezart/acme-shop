// The products the shop front lists, cheapest first.
const products = [
  { name: 'Rocket skates', price: 129 },
  { name: 'Anvil', price: 49 },
  { name: 'Giant magnet', price: 89 },
];

export function listProducts() {
  return [...products].sort((a, b) => a.price - b.price);
}
