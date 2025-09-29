import { useEffect, useRef, useState } from 'react';

// Lightweight interactive hero with parallax layers.
// Desktop: mouse-based parallax; Mobile: device orientation (if permitted).
// Falls back to static gradient/glow if motion not available.

export default function HeroBanner({ children }) {
  const containerRef = useRef(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [needsPermission, setNeedsPermission] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1; // -1..1
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1; // -1..1
      targetRef.current.x = x;
      targetRef.current.y = y;
    };

    const el = containerRef.current;
    el?.addEventListener('mousemove', handleMouseMove);
    return () => el?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Detect if device orientation may require permission (iOS)
    const anyWindow = window;
    const DeviceOrientationEventAny = anyWindow.DeviceOrientationEvent;
    if (
      typeof DeviceOrientationEventAny !== 'undefined' &&
      typeof DeviceOrientationEventAny.requestPermission === 'function'
    ) {
      setNeedsPermission(true);
    }
  }, []);

  useEffect(() => {
    function animate() {
      // Smooth follow (lerp)
      const lerp = 0.08;
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * lerp;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * lerp;

      const x = currentRef.current.x;
      const y = currentRef.current.y;

      // Layer transforms (small multipliers for subtle motion)
      const layer1 = containerRef.current?.querySelector('[data-layer="1"]');
      const layer2 = containerRef.current?.querySelector('[data-layer="2"]');
      const layer3 = containerRef.current?.querySelector('[data-layer="3"]');
      const particles = containerRef.current?.querySelector('[data-layer="particles"]');

      if (layer1) layer1.style.transform = `translate3d(${x * 8}px, ${y * 6}px, 0)`;
      if (layer2) layer2.style.transform = `translate3d(${x * -12}px, ${y * -10}px, 0)`;
      if (layer3) layer3.style.transform = `translate3d(${x * 18}px, ${y * 14}px, 0)`;
      if (particles) particles.style.transform = `translate3d(${x * -6}px, ${y * 5}px, 0)`;

      rafRef.current = requestAnimationFrame(animate);
    }
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  useEffect(() => {
    if (!motionEnabled) return;
    const handleOrientation = (e) => {
      // beta [-180..180] (front-back), gamma [-90..90] (left-right)
      const maxGamma = 45;
      const maxBeta = 45;
      const x = Math.max(-maxGamma, Math.min(maxGamma, e.gamma || 0)) / maxGamma; // -1..1
      const y = Math.max(-maxBeta, Math.min(maxBeta, e.beta || 0)) / maxBeta; // -1..1
      targetRef.current.x = x;
      targetRef.current.y = y;
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [motionEnabled]);

  async function enableMotion() {
    try {
      const anyWindow = window;
      const DeviceOrientationEventAny = anyWindow.DeviceOrientationEvent;
      if (
        typeof DeviceOrientationEventAny !== 'undefined' &&
        typeof DeviceOrientationEventAny.requestPermission === 'function'
      ) {
        const res = await DeviceOrientationEventAny.requestPermission();
        if (res === 'granted') setMotionEnabled(true);
      } else {
        // No permission flow needed on this platform
        setMotionEnabled(true);
      }
    } catch {
      setMotionEnabled(false);
    }
  }

  return (
    <section ref={containerRef} className="relative overflow-hidden rounded-2xl border border-midnight-800/60 bg-gradient-to-b from-midnight-900 to-midnight-950">
      {/* Layered background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {/* Glow gradients */}
        <div data-layer="1" className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
        <div data-layer="2" className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl" />
        <div data-layer="3" className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-400/5 blur-3xl" />

        {/* Particles */}
        <div data-layer="particles" className="absolute inset-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <span key={i} className="absolute block h-1 w-1 rounded-full bg-accent-500/60" style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0.4 + (i % 6) * 0.1
            }} />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
        {children}
        {needsPermission && !motionEnabled && (
          <div className="mt-6">
            <button className="btn" onClick={enableMotion}>Enable Motion Effects</button>
          </div>
        )}
      </div>

      {/* Static fallback note for a11y (visually hidden but screen-reader friendly) */}
      <span className="sr-only">Decorative animated background with parallax motion.</span>
    </section>
  );
}


