export default function RatingStars({ rating = 0 }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  const stars = Array.from({ length: 5 }, (_, i) => {
    if (i < full) return '★';
    if (i === full && half) return '☆';
    return '✩';
  });
  return (
    <span className="text-accent-500">{stars.join(' ')}</span>
  );
}


