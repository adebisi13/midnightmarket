import ImageWithFallback from '../components/ImageWithFallback.jsx';

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="rounded-2xl overflow-hidden border border-midnight-800/60">
            <div className="relative h-64 sm:h-96 w-full">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-midnight-950/40" />
              <div className="relative z-10 h-full flex items-center justify-center">
                <h1 className="text-3xl sm:text-4xl font-extrabold">About MidnightMarket</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <div className="card p-6">
          <h2 className="text-xl font-semibold">Our Mission</h2>
          <p className="mt-3 text-slate-300 text-sm leading-6">
            Midnight Market was founded by a group of developers who wanted to make buying and selling online seamless.
            Our mission is to bring people together through technology. We started with small projects, and now we connect thousands of users worldwide.
            Our values: trust, simplicity, and innovation.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid gap-6 md:grid-cols-2 items-center">
          <div className="card p-6">
            <h2 className="text-xl font-semibold">Our Story</h2>
            <p className="mt-3 text-slate-300 text-sm leading-6">
              Midnight Market began as a late-night experiment—a small team exploring how to make e‑commerce feel as refined as our favorite apps.
              We focused on performance and accessibility first, then layered in a premium midnight aesthetic. Today, we partner with creators and
              small businesses around the world to showcase goods that shine after dark.
            </p>
          </div>
          <div className="card p-3">
            <ImageWithFallback className="h-56 w-full object-cover rounded-xl" src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop" alt="Team working" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <h2 className="text-xl font-semibold">Our Team</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {[
            { name: 'Aria Chen', role: 'Design Lead', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop' },
            { name: 'Noah Patel', role: 'Frontend Engineer', img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=800&auto=format&fit=crop' },
            { name: 'Sofia Reyes', role: 'Product Manager', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop' }
          ].map((m, i) => (
            <div key={i} className="card p-4">
              <ImageWithFallback className="h-40 w-full object-cover rounded-xl" src={m.img} alt={m.name} />
              <p className="mt-3 font-semibold">{m.name}</p>
              <p className="text-sm text-slate-400">{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


