import { useState } from 'react';
import ImageWithFallback from '../components/ImageWithFallback.jsx';

const POSTS = [
  { title: 'Why Apple Still Dominates Laptops', img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop', desc: 'From M-series performance to battery life, Apple’s laptops continue leading the pack. We break down what matters most for creators and pros on the move.' },
  { title: 'The Future of Night-Mode Design', img: 'https://images.unsplash.com/photo-1520975582071-9721c6f4fd50?q=80&w=1200&auto=format&fit=crop', desc: 'Dark themes have matured beyond aesthetics. Learn the UX principles that make night-mode accessible, legible, and delightful across devices.' },
  { title: 'How to Build Faster Product Pages', img: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?q=80&w=1200&auto=format&fit=crop', desc: 'Speed sells. From image optimization to caching techniques, here are practical steps to shave seconds off your product detail views.' },
  { title: 'Creators to Watch This Season', img: 'https://images.unsplash.com/photo-1493119508027-2b584f234d6c?q=80&w=1200&auto=format&fit=crop', desc: 'We spotlight independent makers crafting standout midnight-themed goods—from wearables to desk setups and ambient lighting.' },
  { title: 'The Psychology of Midnight Shopping', img: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?q=80&w=1200&auto=format&fit=crop', desc: 'Late-night browsing taps into different habits. Understand why conversions spike after dark and how to tailor the experience.' },
  { title: 'Setting Up a Creator-Friendly Storefront', img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=1200&auto=format&fit=crop', desc: 'From pricing to photography, get the essentials right to launch a shop that feels premium and welcoming.' },
  { title: 'Minimalism vs. Maximalism in UI', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop', desc: 'Two opposing design philosophies—when to keep it simple and when to go bold, with examples from top brands.' },
  { title: 'Desk Setups That Inspire Flow', img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop', desc: 'From lighting to ergonomics, small tweaks can transform your workspace into a late-night productivity zone.' },
  { title: 'The Rise of Real-Time Shopping', img: 'https://images.unsplash.com/photo-1520975434756-1eb2d72c5a97?q=80&w=1200&auto=format&fit=crop', desc: 'Chat, live video, and instant feedback are shaping the next wave of e-commerce. Here’s how to prepare.' },
  { title: 'Camera Gear for Night Creators', img: 'https://images.unsplash.com/photo-1519183071298-a2962be96f83?q=80&w=1200&auto=format&fit=crop', desc: 'Low-light friendly gear recommendations for creators who shoot after dark—cameras, lenses, and accessories.' },
  { title: 'Shipping That Feels Premium', img: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=1200&auto=format&fit=crop', desc: 'Unboxing moments matter. Packaging and tracking that reflect your brand can improve repeat purchases.' },
  { title: 'Designing with Motion Without Overdoing It', img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop', desc: 'Motion can guide attention and delight users, but too much is distracting. Learn tasteful patterns that scale.' }
];

export default function Blog() {
  const [visible, setVisible] = useState(6);
  const list = POSTS.slice(0, Math.min(visible, 12));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl font-semibold">Blog</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <article key={i} className="card p-4 flex flex-col">
            <ImageWithFallback className="h-44 w-full object-cover rounded-lg" src={p.img} alt={p.title} topic="blog,tech,design" width={1200} height={800} />
            <h2 className="mt-3 font-semibold text-lg">{p.title}</h2>
            <p className="mt-1 text-sm text-slate-400">{p.desc}</p>
            <a href="#" className="mt-3 text-sm text-accent-500 hover:text-accent-400">Read More →</a>
          </article>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <button disabled={visible >= 12} onClick={() => setVisible(v => Math.min(12, v + 3))} className="btn btn-primary disabled:opacity-50">See More</button>
      </div>
    </div>
  );
}


