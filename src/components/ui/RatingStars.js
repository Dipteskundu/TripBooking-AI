export default function RatingStars({ value = 5 }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < value);
  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {stars.map((filled, idx) => (
        <svg
          key={idx}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5"
          aria-hidden="true"
        >
          <path
            d="M10 1.7 12.5 7l5.7.6-4.3 3.8 1.2 5.6L10 14.8 4.9 17l1.2-5.6L1.8 7.6 7.5 7 10 1.7Z"
            fill={filled ? "#F59E0B" : "#E5E7EB"}
          />
        </svg>
      ))}
    </div>
  );
}

