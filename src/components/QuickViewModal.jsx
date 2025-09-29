import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useDispatch, useSelector } from 'react-redux';
import { closeQuickView } from '../store/slices/uiSlice.js';
import { addToCart } from '../store/slices/cartSlice.js';

export default function QuickViewModal() {
  const dispatch = useDispatch();
  const product = useSelector(s => s.ui.quickViewProduct);
  const isOpen = Boolean(product);

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={() => dispatch(closeQuickView())}>
        <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0" enterTo="opacity-100" leave="ease-in duration-150" leaveFrom="opacity-100" leaveTo="opacity-0">
          <div className="fixed inset-0 bg-black/60" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child as={Fragment} enter="ease-out duration-200" enterFrom="opacity-0 translate-y-4" enterTo="opacity-100 translate-y-0" leave="ease-in duration-150" leaveFrom="opacity-100 translate-y-0" leaveTo="opacity-0 translate-y-4">
              <Dialog.Panel className="card w-full max-w-2xl p-4">
                {product && (
                  <div className="grid gap-4 md:grid-cols-2">
                    <img src={product.image} alt={product.title} className="aspect-square w-full rounded-lg object-cover" />
                    <div>
                      <Dialog.Title className="text-lg font-semibold">{product.title}</Dialog.Title>
                      <p className="mt-2 text-sm text-slate-400 line-clamp-5">{product.description}</p>
                      <div className="mt-4 flex items-center justify-between">
                        <span className="text-accent-500 font-semibold">${product.price.toFixed(2)}</span>
                        <button className="btn btn-primary" onClick={() => { dispatch(addToCart(product)); dispatch(closeQuickView()); }}>Add to cart</button>
                      </div>
                    </div>
                  </div>
                )}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}


