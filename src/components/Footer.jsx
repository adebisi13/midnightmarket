export default function Footer() {
  return (
    <footer className="mt-12 border-t border-midnight-800/60 bg-midnight-950/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-sm text-slate-400">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <p className="font-semibold text-slate-200">MidnightMarket</p>
            <p className="mt-3 text-slate-400">Modern storefront for the night crowd.</p>
            <div className="mt-4 flex gap-3">
              <a className="hover:text-slate-200" href="#">Twitter</a>
              <a className="hover:text-slate-200" href="#">Instagram</a>
              <a className="hover:text-slate-200" href="#">GitHub</a>
            </div>
          </div>
          <div>
            <p className="font-semibold text-slate-200">Company</p>
            <ul className="mt-3 space-y-2">
              <li><a className="hover:text-slate-200" href="/about">About</a></li>
              <li><a className="hover:text-slate-200" href="/profile">Profile</a></li>
              <li><a className="hover:text-slate-200" href="/products">Products</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-200">Resources</p>
            <ul className="mt-3 space-y-2">
              <li><a className="hover:text-slate-200" href="/blog">Blog</a></li>
              <li><a className="hover:text-slate-200" href="#">Help Center</a></li>
              <li><a className="hover:text-slate-200" href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-slate-200">Newsletter</p>
            <form className="mt-3 flex gap-2">
              <input type="email" placeholder="you@midnight.com" className="flex-1 rounded bg-midnight-900 border border-midnight-700 px-3 py-2" />
              <button className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} MidnightMarket</p>
          <p className="text-slate-500">Built with React • Tailwind • Vite</p>
        </div>
      </div>
    </footer>
  );
}


