import { useState } from 'react'
import { useLocation } from 'react-router-dom'

interface SidebarItem {
  label: string
  href: string
  icon: string
}

const menuItems: SidebarItem[] = [
  { label: 'Patients', href: '/patients', icon: '👥' },
  { label: 'Medical Files', href: '/medical-files', icon: '📄' },
  { label: 'Procedures', href: '/procedures', icon: '🏥' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path || (path === '/patients' && location.pathname.startsWith('/patients'))

  return (
    <aside
      style={{
        width: collapsed ? '80px' : '280px',
        background: 'linear-gradient(180deg, rgba(20, 29, 58, 0.95), rgba(30, 41, 82, 0.95))',
        backdropFilter: 'blur(20px)',
        color: 'rgba(255, 255, 255, 0.95)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        borderRight: '1px solid rgba(96, 165, 250, 0.2)'
      }}
    >
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid rgba(96, 165, 250, 0.2)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {!collapsed && (
          <div style={{
            fontSize: '18px',
            fontWeight: '700',
            color: 'rgba(96, 165, 250, 1)',
            letterSpacing: '0.5px'
          }}>☰ Menu</div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: 'none',
            border: 'none',
            color: 'rgba(147, 197, 253, 0.8)',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '8px',
            fontSize: '18px',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)';
            e.currentTarget.style.color = 'rgba(147, 197, 253, 1)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = 'rgba(147, 197, 253, 0.8)';
          }}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          {collapsed ? '▶' : '◀'}
        </button>
      </div>

      <nav style={{
        flex: 1,
        padding: '16px 8px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px'
      }}>
        {menuItems.map((item) => {
          const active = isActive(item.href)
          return (
            <a
              key={item.href}
              href={item.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 16px',
                borderRadius: '12px',
                transition: 'all 0.3s ease',
                backgroundColor: active ? 'rgba(59, 130, 246, 0.7)' : 'transparent',
                color: active ? 'rgba(255, 255, 255, 0.98)' : 'rgba(191, 219, 254, 0.7)',
                textDecoration: 'none',
                fontWeight: active ? '600' : '500',
                boxShadow: active ? '0 4px 12px rgba(59, 130, 246, 0.4)' : 'none',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.3)';
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.95)';
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'rgba(191, 219, 254, 0.7)';
                }
              }}
              title={collapsed ? item.label : ''}
            >
              <span style={{ fontSize: '20px', flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && <span style={{ fontSize: '14px' }}>{item.label}</span>}
              {active && !collapsed && (
                <div style={{
                  marginLeft: 'auto',
                  width: '8px',
                  height: '8px',
                  backgroundColor: 'rgba(191, 219, 254, 1)',
                  borderRadius: '50%'
                }}></div>
              )}
            </a>
          )
        })}
      </nav>

      <div style={{
        padding: '16px',
        borderTop: '1px solid rgba(96, 165, 250, 0.2)',
        backgroundColor: 'rgba(15, 23, 42, 0.4)'
      }}>
        {!collapsed ? (
          <div style={{
            fontSize: '11px',
            color: 'rgba(147, 197, 253, 0.6)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <p style={{ margin: 0 }}>© 2026</p>
            <p style={{ margin: 0, fontWeight: '600', color: 'rgba(147, 197, 253, 0.8)' }}>BetterHealthCare</p>
          </div>
        ) : (
          <div style={{
            fontSize: '11px',
            color: 'rgba(147, 197, 253, 0.6)',
            textAlign: 'center'
          }}>©</div>
        )}
      </div>
    </aside>
  )
}
