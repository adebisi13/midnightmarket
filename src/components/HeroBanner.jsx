export default function HeroBanner({ children }) {
  return (
    <section
      className="relative w-full max-w-[1200px] mx-auto
                 rounded-2xl border border-midnight-800/60
                 bg-gradient-to-b from-midnight-900 to-midnight-950
                 px-4 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-24
                 text-center"
    >
      {/* Background glow */}
      <div className="absolute -top-20 -left-20 h-48 w-48 sm:h-64 sm:w-64 
                      rounded-full bg-accent-500/20 blur-3xl" />
      <div className="absolute -bottom-20 -right-20 h-56 w-56 sm:h-72 sm:w-72 
                      rounded-full bg-indigo-500/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}


