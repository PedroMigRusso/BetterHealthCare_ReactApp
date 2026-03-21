import React from 'react'
import { Button } from './Button'

interface ModalProps {
  isOpen: boolean
  title: string
  children: React.ReactNode
  onClose: () => void
  onConfirm?: () => void
  confirmText?: string
  cancelText?: string
  isLoading?: boolean
}

export function Modal({
  isOpen,
  title,
  children,
  onClose,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isLoading = false,
}: ModalProps) {
  if (!isOpen) return null

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      backdropFilter: 'blur(12px)',
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(48px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        borderRadius: '24px',
        boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
        maxWidth: '672px',
        width: '100%',
        margin: '16px',
      }}>
        <div style={{
          padding: '32px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 'bold',
            color: 'white',
          }}>
            {title}
          </h2>
        </div>
        <div style={{
          padding: '32px',
          maxHeight: '384px',
          overflowY: 'auto',
          color: 'rgba(255, 255, 255, 0.9)',
        }}>
          {children}
        </div>
        <div style={{
          paddingLeft: '32px',
          paddingRight: '32px',
          paddingTop: '24px',
          paddingBottom: '24px',
          borderTop: '1px solid rgba(255, 255, 255, 0.2)',
          display: 'flex',
          justifyContent: 'flex-end',
          gap: '12px',
          borderBottomLeftRadius: '24px',
          borderBottomRightRadius: '24px',
        }}>
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            {cancelText}
          </Button>
          {onConfirm && (
            <Button variant="primary" onClick={onConfirm} loading={isLoading}>
              {confirmText}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
