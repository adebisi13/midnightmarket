import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchProducts } from '../store/slices/productsSlice.js';
import { addToCart } from '../store/slices/cartSlice.js';
import ImageWithFallback from '../components/ImageWithFallback.jsx';

export default function ProductDetail() {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const { items, status } = useSelector(s => s.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const product = items.find(p => String(p.id) === String(productId));
  if (!product) {
    return <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10"><p className="text-slate-400">Loading product…</p></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          <ImageWithFallback src={product.image} alt={product.title} className="w-full aspect-square object-cover rounded-xl" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold">{product.title}</h1>
          <p className="mt-2 text-slate-400">{product.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-2xl font-bold text-accent-500">${product.price.toFixed(2)}</span>
            <button className="btn btn-primary" onClick={() => dispatch(addToCart(product))}>Add to cart</button>
          </div>
          <div className="mt-6">
            <Link to={`/chat/${product.id}`} className="btn">Chat with seller</Link>
          </div>
          <div className="mt-8">
            <h2 className="font-semibold">Reviews</h2>
            <p className="mt-2 text-slate-400 text-sm">Reviews are mocked for demo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


