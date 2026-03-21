import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const getVariantStyles = (): React.CSSProperties => {
    switch (variant) {
      case 'primary':
        return {
          background: 'linear-gradient(to right, rgb(37, 99, 235), rgb(29, 78, 216))',
          color: 'white',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        }
      case 'secondary':
        return {
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          color: 'white',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        }
      case 'danger':
        return {
          background: 'linear-gradient(to right, rgb(220, 38, 38), rgb(185, 28, 28))',
          color: 'white',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        }
      case 'success':
        return {
          background: 'linear-gradient(to right, rgb(34, 197, 94), rgb(22, 163, 74))',
          color: 'white',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        }
      case 'outline':
        return {
          backgroundColor: 'transparent',
          border: '2px solid rgba(255, 255, 255, 0.4)',
          color: 'white',
        }
      default:
        return {}
    }
  }

  const getSizeStyles = (): React.CSSProperties => {
    switch (size) {
      case 'sm':
        return { padding: '6px 12px', fontSize: '14px' }
      case 'md':
        return { padding: '10px 20px', fontSize: '16px' }
      case 'lg':
        return { padding: '12px 24px', fontSize: '18px' }
      default:
        return {}
    }
  }

  const baseStyle: React.CSSProperties = {
    fontWeight: '600',
    borderRadius: '8px',
    transition: 'all 200ms',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.5 : 1,
    border: 'none',
    ...getVariantStyles(),
    ...getSizeStyles(),
  }

  return (
    <button
      style={baseStyle}
      className={className}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  )
}
