import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Bars3Icon, ShoppingCartIcon } from '@heroicons/react/24/outline';
import { setMobileMenu } from '../store/slices/uiSlice.js';
import { toggleCart } from '../store/slices/cartSlice.js';

export default function Navbar() {
  const dispatch = useDispatch();
  const cartCount = useSelector(s => s.cart.items.reduce((a, b) => a + b.quantity, 0));
  const mobileMenuOpen = useSelector(s => s.ui.mobileMenuOpen);
  return (
    <header className="sticky top-0 z-40 border-b border-midnight-800/60 bg-midnight-950/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="md:hidden p-2 rounded-lg hover:bg-midnight-800" onClick={() => dispatch(setMobileMenu(!mobileMenuOpen))} aria-label="Toggle menu">
              <Bars3Icon className="w-6 h-6" />
            </button>
            <Link to="/" className="text-accent-500 font-semibold text-lg">MidnightMarket</Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/products" className={({isActive}) => isActive ? 'text-accent-400' : 'text-slate-300 hover:text-slate-100'}>Products</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive ? 'text-accent-400' : 'text-slate-300 hover:text-slate-100'}>About</NavLink>
            <NavLink to="/blog" className={({isActive}) => isActive ? 'text-accent-400' : 'text-slate-300 hover:text-slate-100'}>Blog</NavLink>
            <NavLink to="/profile" className={({isActive}) => isActive ? 'text-accent-400' : 'text-slate-300 hover:text-slate-100'}>Profile</NavLink>
            <NavLink to="/cart" className={({isActive}) => isActive ? 'text-accent-400' : 'text-slate-300 hover:text-slate-100'}>Cart</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <button className="relative btn" onClick={() => dispatch(toggleCart(true))} aria-label="Open cart">
              <ShoppingCartIcon className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-accent-500 text-xs font-bold text-midnight-950 px-1">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-midnight-800/60 bg-midnight-950">
          <div className="px-4 py-3 flex flex-col gap-2">
            <NavLink onClick={() => dispatch(setMobileMenu(false))} to="/products" className="py-2">Products</NavLink>
            <NavLink onClick={() => dispatch(setMobileMenu(false))} to="/about" className="py-2">About</NavLink>
            <NavLink onClick={() => dispatch(setMobileMenu(false))} to="/blog" className="py-2">Blog</NavLink>
            <NavLink onClick={() => dispatch(setMobileMenu(false))} to="/profile" className="py-2">Profile</NavLink>
            <NavLink onClick={() => dispatch(setMobileMenu(false))} to="/cart" className="py-2">Cart</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}


