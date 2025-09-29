import { useDispatch, useSelector } from 'react-redux';
import { clearCart } from '../store/slices/cartSlice.js';

export default function Cart() {
  const dispatch = useDispatch();
  const { items } = useSelector(s => s.cart);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2 card p-4">
          <h2 className="font-semibold">Order Summary</h2>
          <div className="mt-4 space-y-3">
            {items.length === 0 && <p className="text-slate-400">Your cart is empty.</p>}
            {items.map(i => (
              <div className="flex items-center justify-between" key={i.id}>
                <div className="flex items-center gap-3">
                  <img src={i.image} alt={i.title} className="h-16 w-16 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium line-clamp-1">{i.title}</p>
                    <p className="text-sm text-slate-400">Qty {i.quantity}</p>
                  </div>
                </div>
                <p className="font-medium">${(i.price * i.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="card p-4 h-fit">
          <h2 className="font-semibold">Payment</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex items-center justify-between font-semibold">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary w-full">Mock Pay</button>
            <button className="btn w-full" onClick={() => dispatch(clearCart())}>Clear Cart</button>
          </div>
        </section>
      </div>
    </div>
  );
}


