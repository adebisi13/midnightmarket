import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/slices/productsSlice.js';
import ProductCard from '../components/ProductCard.jsx';
import QuickViewModal from '../components/QuickViewModal.jsx';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import ImageWithFallback from '../components/ImageWithFallback.jsx';
import FiltersBar from '../components/FiltersBar.jsx';
import HeroBanner from '../components/HeroBanner.jsx';

export default function Home() {
  const dispatch = useDispatch();
  const { items, status } = useSelector(s => s.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  const featured = items.slice(0, 6);
  const trending = items.slice(6, 14);
  const topSellers = [...items].sort((a,b) => b.rating - a.rating).slice(0, 4);

  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          {/* <HeroBanner>
           <div className="grid gap-8 lg:grid-cols-2 items-center">
  <div>
    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
      Shop the Night
    </h1>
    <p className="mt-4 text-slate-300">
      Discover curated products with a sleek midnight vibe. Smooth browsing, fast checkout, real-time chat.
    </p>
    <div className="mt-6 flex gap-3">
      <a href="#featured" className="btn btn-primary">Featured</a>
      <a href="/products" className="btn">Explore All</a>
    </div>
  </div>
  <div className="rounded-2xl bg-gradient-to-br from-midnight-900 to-midnight-800 p-1 shadow-glow">
    <div className="rounded-2xl bg-midnight-950 p-4">
      <Swiper slidesPerView={1} spaceBetween={16} className="rounded-xl">
        {featured.map(p => (
          <SwiperSlide key={p.id}>
            <ImageWithFallback
              src={p.image}
              alt={p.title}
              className="h-64 w-full object-cover rounded-xl" 
              topic="product"
              width={1200}
              height={640}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </div>
</div>

          </HeroBanner> */
          <HeroBanner>
  <h1 className="text-3xl sm:text-5xl font-bold text-white">
    Welcome to Midnight Market
  </h1>
  <p className="mt-4 text-gray-300 max-w-xl mx-auto">
    Discover, shop, and experience something amazing.
  </p>
  <button className="mt-6 px-6 py-3 rounded-lg bg-accent-500 text-white font-medium">
    Get Started
  </button>
</HeroBanner>
}
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Featured Products</h2>
          <a href="/products" className="text-sm text-slate-300 hover:text-slate-100">View all</a>
        </div>
        <div className="mt-4">
          <FiltersBar />
        </div>
        {status === 'loading' && <p className="mt-6 text-slate-400">Loading…</p>}
        {status === 'failed' && <p className="mt-6 text-red-400">Failed to load products.</p>}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Reviews Section (grid, longer detailed content, profile pics) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-semibold">What our customers say</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name:'Alex Park', pronouns:'they/them', bio:'Designer • Night Owl',
              img:'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=400&auto=format&fit=crop',
              quote:'MidnightMarket nails the vibe. Browsing feels fluid and the UI never fights me. I discovered new creators thanks to the chat feature and checked out in under a minute.'
            },
            {
              name:'Jamie Lee', pronouns:'she/her', bio:'Creator • Seller',
              img:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop',
              quote:'As a small seller, I love how fast the product pages load and how easy it is for buyers to ask questions. The midnight theme makes my items look premium.'
            },
            {
              name:'Marco Diaz', pronouns:'he/him', bio:'Gamer • Streamer',
              img:'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=400&auto=format&fit=crop',
              quote:'Top Sellers and What’s Hot keep me up to date. The entire experience is buttery smooth on mobile and desktop, and the cart never gets in the way.'
            },
            {
              name:'Priya Singh', pronouns:'she/her', bio:'Photographer',
              img:'https://images.unsplash.com/photo-1544005316-04ce1f9c9f22?q=80&w=400&auto=format&fit=crop',
              quote:'I appreciate the attention to accessibility. Text is easy to read in the dark theme, and the subtle animations make it feel modern without distraction.'
            },
            {
              name:'Chris Kim', pronouns:'they/he', bio:'Developer • Maker',
              img:'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=400&auto=format&fit=crop',
              quote:'Search and filters are actually useful. Categories and price range updates are instant. It feels like the store anticipates what I need.'
            },
            {
              name:'Amira Hassan', pronouns:'she/her', bio:'Student • Editor',
              img:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400&auto=format&fit=crop',
              quote:'Even on my older laptop, the site is snappy. The midnight palette is gorgeous and the product photos really pop against it.'
            }
          ].map((r, idx) => (
            <div key={idx} className="card p-5 h-full flex flex-col">
              <div className="flex items-center gap-3">
                <ImageWithFallback className="h-12 w-12 rounded-full object-cover" src={r.img} alt={r.name} topic="person,portrait" width={100} height={100} />
                <div>
                  <p className="font-medium">{r.name} <span className="text-slate-400 text-xs">({r.pronouns})</span></p>
                  <p className="text-xs text-slate-400">{r.bio}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-300 leading-6">“{r.quote}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* What's Hot Now */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">What’s Hot Now</h2>
          <a href="/products" className="text-sm text-slate-300 hover:text-slate-100">See all</a>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {trending.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Top Sellers */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Top Sellers</h2>
          <a href="/products" className="text-sm text-slate-300 hover:text-slate-100">See all</a>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {topSellers.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      

      {/* About Us */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="card p-6 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <h2 className="text-2xl font-semibold">About MidnightMarket</h2>
            <p className="mt-3 text-slate-300 text-sm">
              We curate products that shine after dark—crafted for night owls, gamers, and creators.
              Built by designers and engineers who care about speed, accessibility, and smooth UX.
            </p>
            <p className="mt-3 text-slate-400 text-sm">
              Our mission is to make online shopping feel effortless and inspiring with a premium, modern interface.
            </p>
          </div>
          <div className="rounded-xl bg-gradient-to-br from-midnight-900 to-midnight-800 p-1">
            <div className="rounded-xl bg-midnight-950 p-6 text-sm text-slate-300">
              <ul className="space-y-2 list-disc list-inside">
                <li>Curated midnight aesthetic</li>
                <li>Fast, mobile-first experience</li>
                <li>Real-time chat for product questions</li>
                <li>Privacy-first, no heavy trackers</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <QuickViewModal />
    </div>
  );
}


