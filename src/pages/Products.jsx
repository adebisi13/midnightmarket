import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setFilter } from '../store/slices/productsSlice.js';
import ProductCard from '../components/ProductCard.jsx';
import QuickViewModal from '../components/QuickViewModal.jsx';

export default function Products() {
  const dispatch = useDispatch();
  const { items, status, filters } = useSelector(s => s.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const filtered = useMemo(() => {
    const [min, max] = filters.priceRange;
    let list = items.filter(p => p.price >= min && p.price <= max);
    if (filters.category !== 'all') list = list.filter(p => p.category === filters.category);
    if (filters.query) list = list.filter(p => p.title.toLowerCase().includes(filters.query.toLowerCase()));
    if (filters.sort === 'price-asc') list.sort((a,b) => a.price - b.price);
    if (filters.sort === 'price-desc') list.sort((a,b) => b.price - a.price);
    if (filters.sort === 'popularity') list.sort((a,b) => b.rating - a.rating);
    return list;
  }, [items, filters]);

  const categories = ['all', ...Array.from(new Set(items.map(p => p.category)))];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid gap-8 lg:grid-cols-4">
        <aside className="card p-4 h-fit">
          <h2 className="font-semibold">Filters</h2>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <label className="block text-slate-300">Search</label>
              <input value={filters.query} onChange={e => dispatch(setFilter({ query: e.target.value }))} placeholder="Try: headphones" className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
            </div>
            <div>
              <label className="block text-slate-300">Category</label>
              <select value={filters.category} onChange={e => dispatch(setFilter({ category: e.target.value }))} className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-slate-300">Sort by</label>
              <select value={filters.sort} onChange={e => dispatch(setFilter({ sort: e.target.value }))} className="mt-1 w-full rounded bg-midnight-900 border border-midnight-700 px-3 py-2">
                <option value="popularity">Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-300">Price range</label>
              <div className="mt-2 flex items-center gap-2">
                <input type="number" min="0" value={filters.priceRange[0]} onChange={e => dispatch(setFilter({ priceRange: [Number(e.target.value), filters.priceRange[1]] }))} className="w-24 rounded bg-midnight-900 border border-midnight-700 px-2 py-1" />
                <span>—</span>
                <input type="number" min="0" value={filters.priceRange[1]} onChange={e => dispatch(setFilter({ priceRange: [filters.priceRange[0], Number(e.target.value)] }))} className="w-24 rounded bg-midnight-900 border border-midnight-700 px-2 py-1" />
              </div>
            </div>
          </div>
        </aside>
        <section className="lg:col-span-3">
          {status === 'loading' && <p className="text-slate-400">Loading…</p>}
          {status === 'failed' && <p className="text-red-400">Failed to load products.</p>}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>
      <QuickViewModal />
    </div>
  );
}


