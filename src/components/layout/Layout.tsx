import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'
import { PageTransition } from '../common'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(to bottom right, #0f172a, #1e3a8a, #0f172a)',
      backgroundAttachment: 'fixed',
      overflow: 'hidden',
      position: 'fixed',
      width: '100%',
      top: 0,
      left: 0,
    }}>
      {/* Animated background decorations */}
      <div style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}>
        <div style={{
          position: 'absolute',
          top: '-160px',
          right: '-160px',
          width: '384px',
          height: '384px',
          background: 'rgb(59, 130, 246)',
          borderRadius: '50%',
          mixBlendMode: 'multiply',
          filter: 'blur(80px)',
          opacity: 0.2,
          animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }}></div>
        <div style={{
          position: 'absolute',
          bottom: '-160px',
          left: '-160px',
          width: '384px',
          height: '384px',
          background: 'rgb(147, 51, 234)',
          borderRadius: '50%',
          mixBlendMode: 'multiply',
          filter: 'blur(80px)',
          opacity: 0.2,
          animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite 2s',
        }}></div>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '384px',
          height: '384px',
          background: 'rgb(37, 99, 235)',
          borderRadius: '50%',
          mixBlendMode: 'multiply',
          filter: 'blur(80px)',
          opacity: 0.1,
          animation: 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite 4s',
        }}></div>
      </div>

      {/* Content */}
      <Navbar />
      <div style={{
        display: 'flex',
        flex: 1,
        overflow: 'hidden',
        position: 'relative',
        zIndex: 10,
        gap: '16px',
      }}>
        <Sidebar />
        <main style={{
          flex: 1,
          overflow: 'auto',
          backgroundColor: 'transparent',
          paddingRight: '16px',
          paddingBottom: '16px',
          scrollBehavior: 'smooth',
        }}>
          <div style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '24px 32px',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <PageTransition>
              {children}
            </PageTransition>
          </div>
        </main>
      </div>
    </div>
  )
}
