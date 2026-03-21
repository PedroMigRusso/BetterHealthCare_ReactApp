import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApi } from '../context/ApiContext'
import { Alert, Loading, PageTransition } from '../components/common'
import { Button } from '../components/common'

interface DashboardStats {
  totalPatients: number
  totalProcedures: number
  totalActions: number
  totalFiles: number
}

interface RecentAction {
  id: number
  patientName: string
  patientId: number
  procedureName: string
  procedureType: string
  date: string
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function Dashboard() {
  const navigate = useNavigate()
  const { isConnected, isChecking } = useApi()
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 0,
    totalProcedures: 0,
    totalActions: 0,
    totalFiles: 0,
  })
  const [recentActions, setRecentActions] = useState<RecentAction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // Fetch patients
        const patientsRes = await fetch(`${API_BASE_URL}/Patients`)
        const patients = patientsRes.ok ? await patientsRes.json() : []

        // Fetch procedures
        const procRes = await fetch(`${API_BASE_URL}/Procedure`)
        const procedures = procRes.ok ? await procRes.json() : []

        // Fetch files
        const filesRes = await fetch(`${API_BASE_URL}/files`)
        const files = filesRes.ok ? await filesRes.json() : []

        // Fetch all actions and recent ones
        let allActions: RecentAction[] = []
        for (const patient of patients) {
          const actionsRes = await fetch(`${API_BASE_URL}/patients/${patient.id}/actions`)
          if (actionsRes.ok) {
            const actions = await actionsRes.json()
            allActions = allActions.concat(
              actions.map((action: any) => ({
                id: action.id,
                patientName: patient.name,
                patientId: patient.id,
                procedureName: action.procedure?.name || 'Unknown',
                procedureType: action.procedure?.type || 'Unknown',
                date: action.dateOfProcedure,
              }))
            )
          }
        }

        setStats({
          totalPatients: patients.length,
          totalProcedures: procedures.length,
          totalActions: allActions.length,
          totalFiles: files.length,
        })

        // Get last 5 actions sorted by date
        const recent = allActions
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 5)
        setRecentActions(recent)
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err)
      } finally {
        setLoading(false)
      }
    }

    if (isConnected && !isChecking) {
      fetchDashboardData()
    }
  }, [isConnected, isChecking])

  if (isChecking || loading) {
    return <Loading />
  }

  return (
    <PageTransition>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ marginBottom: '8px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '900',
            color: 'rgba(255, 255, 255, 0.98)',
            margin: '0 0 8px 0',
            letterSpacing: '-1px'
          }}>
            📊 Dashboard
          </h1>
          <p style={{
            fontSize: '15px',
            color: 'rgba(191, 219, 254, 0.8)',
            margin: '0',
            fontWeight: '500'
          }}>
            Welcome to your healthcare management system
          </p>
        </div>

        {isConnected ? (
          <Alert type="success" message="API Connection: Active ✨" />
        ) : (
          <Alert type="error" message="API Connection: Failed ⚠️" />
        )}

        {/* Statistics Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            marginTop: '16px',
          }}
        >
          {/* Total Patients Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -8 }}
            style={{
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgb(37, 99, 235), rgb(34, 211, 238))',
                borderRadius: '24px',
                filter: 'blur(20px)',
                opacity: 0.4,
              }}
            ></div>
            <div
              style={{
                position: 'relative',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(48px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '24px',
                boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
                padding: '24px 32px',
                color: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p
                    style={{
                      color: 'rgba(191, 219, 254, 1)',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Total Patients
                  </p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    style={{
                      fontSize: '48px',
                      fontWeight: '900',
                      marginTop: '12px',
                      background: 'linear-gradient(to right, rgb(147, 197, 253), rgb(165, 243, 252))',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stats.totalPatients}
                  </motion.p>
                </div>
                <div
                  style={{
                    fontSize: '48px',
                    opacity: 0.3,
                  }}
                >
                  👥
                </div>
              </div>
              <p
                style={{
                  color: 'rgba(191, 219, 254, 1)',
                  fontSize: '12px',
                  marginTop: '16px',
                  fontWeight: '500',
                }}
              >
                Active patient records
              </p>
            </div>
          </motion.div>

          {/* Medical Files Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8 }}
            style={{
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgb(34, 197, 94), rgb(5, 150, 105))',
                borderRadius: '24px',
                filter: 'blur(20px)',
                opacity: 0.4,
              }}
            ></div>
            <div
              style={{
                position: 'relative',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(48px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '24px',
                boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
                padding: '24px 32px',
                color: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p
                    style={{
                      color: 'rgba(187, 247, 208, 1)',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Medical Files
                  </p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    style={{
                      fontSize: '48px',
                      fontWeight: '900',
                      marginTop: '12px',
                      background: 'linear-gradient(to right, rgb(187, 247, 208), rgb(167, 243, 208))',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stats.totalFiles}
                  </motion.p>
                </div>
                <div
                  style={{
                    fontSize: '48px',
                    opacity: 0.3,
                  }}
                >
                  📄
                </div>
              </div>
              <p
                style={{
                  color: 'rgba(187, 247, 208, 1)',
                  fontSize: '12px',
                  marginTop: '16px',
                  fontWeight: '500',
                }}
              >
                Documents stored
              </p>
            </div>
          </motion.div>

          {/* Procedures Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8 }}
            style={{
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgb(147, 51, 234), rgb(236, 72, 153))',
                borderRadius: '24px',
                filter: 'blur(20px)',
                opacity: 0.4,
              }}
            ></div>
            <div
              style={{
                position: 'relative',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(48px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '24px',
                boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
                padding: '24px 32px',
                color: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p
                    style={{
                      color: 'rgba(233, 213, 255, 1)',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Procedures
                  </p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    style={{
                      fontSize: '48px',
                      fontWeight: '900',
                      marginTop: '12px',
                      background: 'linear-gradient(to right, rgb(233, 213, 255), rgb(249, 168, 212))',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stats.totalProcedures}
                  </motion.p>
                </div>
                <div
                  style={{
                    fontSize: '48px',
                    opacity: 0.3,
                  }}
                >
                  ⚕️
                </div>
              </div>
              <p
                style={{
                  color: 'rgba(233, 213, 255, 1)',
                  fontSize: '12px',
                  marginTop: '16px',
                  fontWeight: '500',
                }}
              >
                Templates available
              </p>
            </div>
          </motion.div>

          {/* Actions Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            whileHover={{ y: -8 }}
            style={{
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, rgb(234, 88, 12), rgb(220, 38, 38))',
                borderRadius: '24px',
                filter: 'blur(20px)',
                opacity: 0.4,
              }}
            ></div>
            <div
              style={{
                position: 'relative',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(48px)',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                borderRadius: '24px',
                boxShadow: '0 20px 25px rgba(0, 0, 0, 0.1)',
                padding: '24px 32px',
                color: 'white',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <p
                    style={{
                      color: 'rgba(254, 216, 180, 1)',
                      fontSize: '12px',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    Actions
                  </p>
                  <motion.p
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    style={{
                      fontSize: '48px',
                      fontWeight: '900',
                      marginTop: '12px',
                      background: 'linear-gradient(to right, rgb(254, 216, 180), rgb(252, 165, 165))',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {stats.totalActions}
                  </motion.p>
                </div>
                <div
                  style={{
                    fontSize: '48px',
                    opacity: 0.3,
                  }}
                >
                  📋
                </div>
              </div>
              <p
                style={{
                  color: 'rgba(254, 216, 180, 1)',
                  fontSize: '12px',
                  marginTop: '16px',
                  fontWeight: '500',
                }}
              >
                Procedure history
              </p>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            marginTop: '32px',
            marginBottom: '24px',
          }}
        >
          <Button
            variant="primary"
            onClick={() => navigate('/patients')}
            size="lg"
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
          >
            👥 View Patients
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/procedures')}
            size="lg"
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
          >
            ⚕️ Manage Procedures
          </Button>
          <Button
            variant="secondary"
            onClick={() => navigate('/medical-files')}
            size="lg"
            style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
          >
            📄 View Files
          </Button>
        </div>

        {/* Recent Activity */}
        {recentActions.length > 0 && (
          <div
            style={{
              backgroundColor: 'rgba(96, 165, 250, 0.12)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(96, 165, 250, 0.3)',
              borderRadius: '16px',
              padding: '32px',
              marginTop: '16px',
            }}
          >
            <h2
              style={{
                fontSize: '20px',
                fontWeight: '700',
                color: 'rgba(255, 255, 255, 0.95)',
                marginBottom: '24px',
                margin: '0 0 24px 0',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              ⚡ Recent Activity
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {recentActions.map((action, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate(`/patients/${action.patientId}/actions/${action.id}`)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '20px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 200ms',
                    borderLeft: '4px solid rgba(96, 165, 250, 1)',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.backgroundColor = 'rgba(96, 165, 250, 0.15)';
                    el.style.borderLeftColor = 'rgba(147, 197, 253, 1)';
                    el.style.boxShadow = '0 4px 12px rgba(96, 165, 250, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    el.style.borderLeftColor = 'rgba(96, 165, 250, 1)';
                    el.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p
                      style={{
                        fontWeight: '600',
                        color: 'rgba(255, 255, 255, 0.95)',
                        fontSize: '15px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        margin: 0,
                      }}
                    >
                      {action.patientName}
                    </p>
                    <p
                      style={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        marginTop: '8px',
                        fontWeight: '500',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        margin: '8px 0 0 0',
                      }}
                    >
                      {action.procedureName}
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          backgroundColor: 'rgba(96, 165, 250, 0.2)',
                          color: 'rgba(191, 219, 254, 1)',
                          fontSize: '12px',
                          fontWeight: '600',
                          borderRadius: '9999px',
                          flexShrink: 0,
                          border: '1px solid rgba(96, 165, 250, 0.4)',
                        }}
                      >
                        {action.procedureType}
                      </span>
                    </p>
                  </div>
                  <div
                    style={{
                      textAlign: 'right',
                      flexShrink: 0,
                    }}
                  >
                    <p
                      style={{
                        fontSize: '14px',
                        fontWeight: '600',
                        color: 'rgba(255, 255, 255, 0.7)',
                        margin: 0,
                      }}
                    >
                      📅 {new Date(action.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {recentActions.length === 0 && stats.totalPatients === 0 && (
          <div
            style={{
              backgroundColor: 'rgba(96, 165, 250, 0.12)',
              backdropFilter: 'blur(12px)',
              border: '2px dashed rgba(96, 165, 250, 0.3)',
              borderRadius: '16px',
              padding: '48px',
              marginTop: '16px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '64px', marginBottom: '16px' }}>👋</div>
            <h3
              style={{
                fontSize: '28px',
                fontWeight: '700',
                color: 'rgba(255, 255, 255, 0.95)',
                marginBottom: '16px',
                margin: '0 0 16px 0',
              }}
            >
              Welcome to BetterHealthCare
            </h3>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.7)',
                marginBottom: '32px',
                fontSize: '16px',
                margin: '0 0 32px 0',
              }}
            >
              Get started by creating your first patient record
            </p>
            <Button variant="primary" onClick={() => navigate('/patients')} size="lg">
              ➕ Add Your First Patient
            </Button>
          </div>
        )}
      </div>
    </PageTransition>
  )
}
