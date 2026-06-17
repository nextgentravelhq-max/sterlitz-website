interface SectionTitleProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionTitle({ label, title, subtitle, align = 'left', light = false }: SectionTitleProps) {
  const textAlign = align === 'center' ? 'center' : 'left'
  const dividerStyle: React.CSSProperties =
    align === 'center'
      ? { margin: '14px auto 20px', width: 48, height: 2, background: 'linear-gradient(90deg, var(--gold), transparent)', backgroundSize: '200%', backgroundPosition: 'left' }
      : { margin: '14px 0 20px', width: 48, height: 2, background: 'linear-gradient(90deg, var(--gold), transparent)' }

  return (
    <div style={{ textAlign }}>
      {label && (
        <p className="section-label" style={{ color: 'var(--olive)' }}>
          {label}
        </p>
      )}
      <h2
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 400,
          fontSize: 'clamp(1.8rem, 4vw, 3rem)',
          color: light ? 'var(--text-primary)' : 'var(--text-primary)',
          letterSpacing: '0.02em',
          lineHeight: 1.15,
        }}
      >
        {title}
      </h2>
      <div style={dividerStyle} />
      {subtitle && (
        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 'clamp(0.9rem, 1.5vw, 1.05rem)',
            lineHeight: 1.8,
            maxWidth: align === 'center' ? 600 : 560,
            margin: align === 'center' ? '0 auto' : '0',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
