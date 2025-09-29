import { useMemo, useState } from 'react';

const ULTIMATE_FALLBACK = '/placeholder.svg';

export default function ImageWithFallback({ src, alt = '', className = '', topic = 'shopping,product', width = 800, height = 600 }) {
  const [stage, setStage] = useState('primary'); // primary -> unsplash -> ultimate
  const validPrimary = typeof src === 'string' && src.length > 8;

  const unsplashUrl = useMemo(() => `https://source.unsplash.com/${width}x${height}/?${encodeURIComponent(topic)}`, [topic, width, height]);

  const finalSrc = stage === 'primary' && validPrimary
    ? src
    : stage === 'unsplash'
      ? unsplashUrl
      : ULTIMATE_FALLBACK;

  function handleError() {
    if (stage === 'primary') setStage('unsplash');
    else if (stage === 'unsplash') setStage('ultimate');
  }

  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className || 'bg-midnight-900 text-slate-400'}
      onError={handleError}
      loading="lazy"
      referrerPolicy="no-referrer"
      crossOrigin="anonymous"
    />
  );
}


