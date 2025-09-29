export async function loadProducts() {
  const res = await fetch('/mock-data/products.json');
  if (!res.ok) throw new Error('Failed to load products');
  return await res.json();
}


