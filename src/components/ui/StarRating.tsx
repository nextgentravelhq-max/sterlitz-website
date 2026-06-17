interface StarRatingProps {
  rating: number
  size?: number
}

export function StarRating({ rating, size = 16 }: StarRatingProps) {
  return (
    <span
      style={{ display: 'inline-flex', gap: 2, alignItems: 'center' }}
      aria-label={`${rating} von 5 Sternen`}
    >
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = i <= Math.floor(rating)
        const partial = !filled && i === Math.ceil(rating) && rating % 1 > 0
        return (
          <svg
            key={i}
            width={size}
            height={size}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <defs>
              {partial && (
                <linearGradient id={`partial-${i}`} x1="0" x2="1" y1="0" y2="0">
                  <stop offset={`${(rating % 1) * 100}%`} stopColor="var(--gold)" />
                  <stop offset={`${(rating % 1) * 100}%`} stopColor="var(--text-dim)" />
                </linearGradient>
              )}
            </defs>
            <polygon
              points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
              fill={
                filled
                  ? 'var(--gold)'
                  : partial
                  ? `url(#partial-${i})`
                  : 'var(--text-dim)'
              }
            />
          </svg>
        )
      })}
    </span>
  )
}
