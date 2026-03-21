import { useState } from 'react'
import { useLocation } from 'react-router-dom'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <nav style={{
      background: 'linear-gradient(135deg, rgba(30, 58, 138, 0.95), rgba(37, 99, 235, 0.95)) rgba(15, 23, 42, 0.9)',
      backdropFilter: 'blur(20px)',
      borderBottom: '2px solid rgba(96, 165, 250, 0.5)',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '72px' }}>
          {/* Logo */}
          <a href="/" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }} onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
          }} onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
          }}>
            <div style={{ fontSize: '40px' }}>🏥</div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: '800',
                color: 'rgba(255, 255, 255, 0.98)',
                margin: '0',
                letterSpacing: '-0.5px',
                textShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
              }}>BetterHealthCare</h1>
              <p style={{
                fontSize: '12px',
                color: 'rgba(191, 219, 254, 0.9)',
                margin: '4px 0 0 0',
                fontWeight: '500'
              }}>Healthcare Management System</p>
            </div>
          </a>

          {/* Desktop Menu */}
          <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
            <a 
              href="/" 
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: isActive('/') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)',
                textDecoration: 'none',
                paddingBottom: '4px',
                borderBottom: isActive('/') ? '2px solid rgba(147, 197, 253, 1)' : '2px solid transparent',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.98)';
                if (!isActive('/')) e.currentTarget.style.borderBottomColor = 'rgba(147, 197, 253, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive('/') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)';
                if (!isActive('/')) e.currentTarget.style.borderBottomColor = 'transparent';
              }}
            >
              📊 Dashboard
            </a>
            <a 
              href="/patients" 
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: isActive('/patients') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)',
                textDecoration: 'none',
                paddingBottom: '4px',
                borderBottom: isActive('/patients') ? '2px solid rgba(147, 197, 253, 1)' : '2px solid transparent',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.98)';
                if (!isActive('/patients')) e.currentTarget.style.borderBottomColor = 'rgba(147, 197, 253, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive('/patients') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)';
                if (!isActive('/patients')) e.currentTarget.style.borderBottomColor = 'transparent';
              }}
            >
              👥 Patients
            </a>
            <a 
              href="/procedures" 
              style={{
                fontSize: '14px',
                fontWeight: '600',
                color: isActive('/procedures') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)',
                textDecoration: 'none',
                paddingBottom: '4px',
                borderBottom: isActive('/procedures') ? '2px solid rgba(147, 197, 253, 1)' : '2px solid transparent',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.98)';
                if (!isActive('/procedures')) e.currentTarget.style.borderBottomColor = 'rgba(147, 197, 253, 0.5)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = isActive('/procedures') ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.9)';
                if (!isActive('/procedures')) e.currentTarget.style.borderBottomColor = 'transparent';
              }}
            >
              🏥 Procedures
            </a>
            <div style={{ width: '1px', height: '24px', backgroundColor: 'rgba(147, 197, 253, 0.4)' }}></div>
            <button style={{
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 0.8))',
              color: 'rgba(255, 255, 255, 0.98)',
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 1), rgba(37, 99, 235, 1))';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.5)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 0.8))';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
            >
              👤 Account
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            style={{
              background: 'none',
              border: 'none',
              color: 'rgba(255, 255, 255, 0.9)',
              cursor: 'pointer',
              fontSize: '24px',
              padding: '8px',
              display: 'block'
            }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{
            paddingBottom: '16px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(147, 197, 253, 0.3)',
            backgroundColor: 'rgba(15, 23, 42, 0.4)'
          }}>
            <a href="/" style={{
              display: 'block',
              color: 'rgba(191, 219, 254, 0.9)',
              textDecoration: 'none',
              paddingTop: '12px',
              paddingBottom: '12px',
              paddingLeft: '16px',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.98)';
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(191, 219, 254, 0.9)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
              Dashboard
            </a>
            <a href="#" style={{
              display: 'block',
              color: 'rgba(191, 219, 254, 0.9)',
              textDecoration: 'none',
              paddingTop: '12px',
              paddingBottom: '12px',
              paddingLeft: '16px',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.98)';
              e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(191, 219, 254, 0.9)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}>
              Help
            </a>
            <button style={{
              width: 'calc(100% - 32px)',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.8), rgba(37, 99, 235, 0.8))',
              color: 'rgba(255, 255, 255, 0.98)',
              padding: '12px 16px',
              margin: '12px 16px 0 16px',
              borderRadius: '8px',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textAlign: 'left'
            }}>
              Sign Out
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
