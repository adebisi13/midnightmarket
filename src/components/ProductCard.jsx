import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../store/slices/cartSlice.js';
import { openQuickView } from '../store/slices/uiSlice.js';
import RatingStars from './RatingStars.jsx';
import ImageWithFallback from './ImageWithFallback.jsx';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="card p-4 flex flex-col">
      <Link to={`/products/${product.id}`} className="aspect-square overflow-hidden rounded-lg bg-midnight-800">
        <ImageWithFallback src={product.image} alt={product.title} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
      </Link>
      <div className="mt-3 flex-1 flex flex-col">
        <h3 className="font-semibold text-slate-100 line-clamp-2">{product.title}</h3>
        <div className="mt-1 text-sm text-slate-400">{product.category}</div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-accent-500 font-semibold">${product.price.toFixed(2)}</span>
          <RatingStars rating={product.rating} />
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="btn" onClick={() => dispatch(openQuickView(product))}>Quick View</button>
          <button className="btn btn-primary" onClick={() => dispatch(addToCart(product))}>Add</button>
        </div>
      </div>
    </div>
  );
}


