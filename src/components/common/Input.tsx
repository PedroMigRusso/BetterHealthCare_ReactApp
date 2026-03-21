import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export function Input({
  label,
  error,
  helperText,
  className = '',
  ...props
}: InputProps) {
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(12px)',
    border: `1px solid ${error ? 'rgba(244, 63, 94, 0.5)' : 'rgba(255, 255, 255, 0.3)'}`,
    borderRadius: '8px',
    color: 'white',
    fontSize: '16px',
    transition: 'all 200ms',
    outline: 'none',
  }

  return (
    <div style={{ width: '100%' }}>
      {label && (
        <label style={{
          display: 'block',
          fontSize: '14px',
          fontWeight: '600',
          color: 'white',
          marginBottom: '10px',
        }}>
          {label}
        </label>
      )}
      <input
        style={inputStyle}
        className={className}
        {...props}
      />
      {error && (
        <p style={{
          marginTop: '8px',
          fontSize: '14px',
          fontWeight: '500',
          color: 'rgba(252, 165, 165, 1)',
        }}>
          ❌ {error}
        </p>
      )}
      {helperText && !error && (
        <p style={{
          marginTop: '8px',
          fontSize: '14px',
          color: 'rgba(255, 255, 255, 0.6)',
        }}>
          ℹ️ {helperText}
        </p>
      )}
    </div>
  )
}
