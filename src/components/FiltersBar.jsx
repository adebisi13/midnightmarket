import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../store/slices/productsSlice.js';

export default function FiltersBar() {
  const dispatch = useDispatch();
  const { filters, items } = useSelector(s => s.products);
  const categories = ['all', ...Array.from(new Set(items.map(p => p.category)))];

  return (
    <div className="card p-3 flex flex-col md:flex-row gap-3 items-center">
      <input value={filters.query} onChange={e => dispatch(setFilter({ query: e.target.value }))} placeholder="Search products" className="flex-1 rounded bg-midnight-900 border border-midnight-700 px-3 py-2 w-full" />
      <select value={filters.category} onChange={e => dispatch(setFilter({ category: e.target.value }))} className="rounded bg-midnight-900 border border-midnight-700 px-3 py-2">
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={filters.sort} onChange={e => dispatch(setFilter({ sort: e.target.value }))} className="rounded bg-midnight-900 border border-midnight-700 px-3 py-2">
        <option value="popularity">Popularity</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
      </select>
    </div>
  );
}


