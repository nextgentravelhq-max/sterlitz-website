interface PlaceholderImageProps {
  label?: string
  height?: number | string
  style?: React.CSSProperties
  className?: string
  variant?: 'bar' | 'food' | 'lounge' | 'outdoor' | 'historic' | 'person' | 'default'
}

const gradients: Record<NonNullable<PlaceholderImageProps['variant']>, string> = {
  bar: 'linear-gradient(135deg, #1a1620 0%, #2a2028 40%, #1e1c1a 70%, #231e18 100%)',
  food: 'linear-gradient(135deg, #1c1a18 0%, #2a2218 40%, #221e18 100%)',
  lounge: 'linear-gradient(135deg, #1a1c20 0%, #1e2228 40%, #1a1c1e 100%)',
  outdoor: 'linear-gradient(135deg, #181c1a 0%, #1e241e 40%, #1a201c 100%)',
  historic: 'linear-gradient(135deg, #1c1c18 0%, #28261e 40%, #1e1c16 100%)',
  person: 'linear-gradient(160deg, #1c1a20 0%, #24202a 50%, #1c1a20 100%)',
  default: 'linear-gradient(135deg, #1c1c20 0%, #24222a 40%, #1c1a20 100%)',
}

export function PlaceholderImage({
  label,
  height = 320,
  style,
  className,
  variant = 'default',
}: PlaceholderImageProps) {
  return (
    <div
      className={className}
      style={{
        width: '100%',
        height,
        background: gradients[variant],
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        position: 'relative',
        overflow: 'hidden',
        ...style,
      }}
    >
      {/* subtle grain overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\' opacity=\'0.03\'/%3E%3C/svg%3E")',
          backgroundSize: '180px',
          opacity: 0.6,
        }}
        aria-hidden="true"
      />
      {/* camera icon */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        style={{ opacity: 0.2, position: 'relative' }}
        aria-hidden="true"
      >
        <path
          d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
          stroke="var(--text-primary)"
          strokeWidth="1.5"
          fill="none"
        />
        <circle cx="12" cy="13" r="4" stroke="var(--text-primary)" strokeWidth="1.5" fill="none" />
      </svg>
      {label && (
        <span
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--text-dim)',
            position: 'relative',
            textAlign: 'center',
            padding: '0 16px',
          }}
        >
          {label}
        </span>
      )}
    </div>
  )
}
