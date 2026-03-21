interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  onClose?: () => void
}

export function Alert({ type, message, onClose }: AlertProps) {
  const getStyles = () => {
    const baseStyle: React.CSSProperties = {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(12px)',
      padding: '1rem',
      marginBottom: '1rem',
      borderRadius: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s',
    }

    const typeStyles: Record<string, React.CSSProperties> = {
      success: {
        ...baseStyle,
        borderLeft: '4px solid rgb(74, 222, 128)',
        color: 'rgba(187, 247, 208, 1)',
      },
      error: {
        ...baseStyle,
        borderLeft: '4px solid rgb(248, 113, 113)',
        color: 'rgba(254, 202, 202, 1)',
      },
      warning: {
        ...baseStyle,
        borderLeft: '4px solid rgb(251, 191, 36)',
        color: 'rgba(254, 243, 199, 1)',
      },
      info: {
        ...baseStyle,
        borderLeft: '4px solid rgb(96, 165, 250)',
        color: 'rgba(191, 219, 254, 1)',
      },
    }
    return typeStyles[type]
  }

  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️',
  }

  return (
    <div style={getStyles()}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontSize: '1.5rem' }}>{icons[type]}</span>
        <p style={{ fontWeight: '500', lineHeight: '1.5' }}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            marginLeft: '1rem',
            background: 'none',
            border: 'none',
            color: 'currentColor',
            cursor: 'pointer',
            fontSize: '1.25rem',
            opacity: 0.7,
            transition: 'opacity 0.2s',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  )
}
