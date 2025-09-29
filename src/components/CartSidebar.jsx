import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart, updateQuantity, removeFromCart, clearCart } from '../store/slices/cartSlice.js';
import { Link } from 'react-router-dom';
import ImageWithFallback from './ImageWithFallback.jsx';

export default function CartSidebar() {
  const dispatch = useDispatch();
  const { isOpen, items } = useSelector(s => s.cart);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => dispatch(toggleCart(false))}>
        <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/60" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child as={Fragment} enter="transform transition ease-in-out duration-300" enterFrom="translate-x-full" enterTo="translate-x-0" leave="transform transition ease-in-out duration-200" leaveFrom="translate-x-0" leaveTo="translate-x-full">
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-midnight-950 shadow-xl border-l border-midnight-800">
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="flex items-start justify-between">
                        <Dialog.Title className="text-lg font-semibold">Your Cart</Dialog.Title>
                        <button className="btn" onClick={() => dispatch(toggleCart(false))}>Close</button>
                      </div>
                      <div className="mt-6 space-y-4">
                        {items.length === 0 && <p className="text-slate-400">Your cart is empty.</p>}
                        {items.map(item => (
                          <div key={item.id} className="flex gap-3">
                            <ImageWithFallback src={item.image} alt={item.title} className="h-20 w-20 rounded-lg object-cover" />
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <p className="font-medium line-clamp-1">{item.title}</p>
                                <button className="text-sm text-slate-400 hover:text-slate-200" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
                              </div>
                              <div className="mt-1 text-sm text-slate-400">${item.price.toFixed(2)}</div>
                              <div className="mt-2 flex items-center gap-2">
                                <input type="number" min="1" value={item.quantity} onChange={e => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))} className="w-16 rounded bg-midnight-900 border border-midnight-700 px-2 py-1" />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="border-t border-midnight-800 p-6">
                      <div className="flex items-center justify-between">
                        <p className="text-slate-400">Subtotal</p>
                        <p className="font-semibold">${subtotal.toFixed(2)}</p>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Link className="btn btn-primary flex-1 text-center" to="/cart" onClick={() => dispatch(toggleCart(false))}>Checkout</Link>
                        <button className="btn" onClick={() => dispatch(clearCart())}>Clear</button>
                      </div>
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}


