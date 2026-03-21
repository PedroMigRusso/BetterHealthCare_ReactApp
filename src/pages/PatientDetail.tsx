import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Patient, PatientAction } from '../types/api'
import { Alert, PageTransition, Loading } from '../components/common'
import { PatientDetailsView } from '../components/patients'
import { useProcedures } from '../hooks'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function PatientDetail() {
  const { patientId } = useParams<{ patientId: string }>()
  const navigate = useNavigate()
  const { procedures } = useProcedures()
  const [patient, setPatient] = useState<Patient | null>(null)
  const [actions, setActions] = useState<PatientAction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isLoadingActions, setIsLoadingActions] = useState(false)

  useEffect(() => {
    fetchPatientData()
  }, [patientId])

  const fetchPatientData = async () => {
    setLoading(true)
    setError(null)
    try {
      // Fetch patient
      const patientRes = await fetch(`${API_BASE_URL}/Patients/${patientId}`)
      if (!patientRes.ok) throw new Error('Patient not found')
      const patientData = await patientRes.json()
      setPatient(patientData)

      // Fetch actions
      await fetchPatientActions(parseInt(patientId || '0'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load patient')
    } finally {
      setLoading(false)
    }
  }

  const fetchPatientActions = async (pId: number) => {
    setIsLoadingActions(true)
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${pId}/actions`)
      if (response.ok) {
        setActions(await response.json())
      }
    } catch (err) {
      console.error('Failed to fetch actions:', err)
    } finally {
      setIsLoadingActions(false)
    }
  }

  const handleAddAction = async (actionData: any) => {
    try {
      if (!patient) return false
      const response = await fetch(`${API_BASE_URL}/patients/${patient.id}/actions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(actionData),
      })
      if (!response.ok) throw new Error('Failed to create action')
      await fetchPatientActions(patient.id)
      return true
    } catch (err) {
      console.error('Failed to add action:', err)
      return false
    }
  }

  const handleDeleteAction = async (actionId: number) => {
    try {
      if (!patient) return false
      const response = await fetch(`${API_BASE_URL}/patients/${patient.id}/actions/${actionId}`, {
        method: 'DELETE',
      })
      if (!response.ok) throw new Error('Failed to delete action')
      await fetchPatientActions(patient.id)
      return true
    } catch (err) {
      console.error('Failed to delete action:', err)
      return false
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error || !patient) {
    return (
      <PageTransition>
        <div>
          <button
            onClick={() => navigate('/patients')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: 'rgba(96, 165, 250, 0.15)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              borderRadius: '10px',
              color: 'rgba(96, 165, 250, 0.95)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 200ms ease',
              outline: 'none',
              marginBottom: '24px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.25)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.6)';
              e.currentTarget.style.color = 'rgba(96, 165, 250, 1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(96, 165, 250, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.4)';
              e.currentTarget.style.color = 'rgba(96, 165, 250, 0.95)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>←</span>
            <span>Back to Patients</span>
          </button>
          <Alert
            type="error"
            message={error || 'Patient not found'}
            onClose={() => setError(null)}
          />
        </div>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <div>
        {/* Header with Back Button */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: '32px' }}
        >
          <button
            onClick={() => navigate('/patients')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: 'rgba(96, 165, 250, 0.15)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              borderRadius: '10px',
              color: 'rgba(96, 165, 250, 0.95)',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 200ms ease',
              outline: 'none',
              marginBottom: '16px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.25)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.6)';
              e.currentTarget.style.color = 'rgba(96, 165, 250, 1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(96, 165, 250, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.4)';
              e.currentTarget.style.color = 'rgba(96, 165, 250, 0.95)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>←</span>
            <span>Back to Patients</span>
          </button>
        </motion.div>

        {/* Patient Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            marginBottom: '32px'
          }}
        >
          <div style={{ padding: '32px' }}>
            <div style={{ marginBottom: '24px' }}>
              <h1 style={{
                fontSize: '42px',
                fontWeight: '900',
                color: 'rgba(255, 255, 255, 0.98)',
                margin: '0 0 8px 0',
                letterSpacing: '-1px'
              }}>
                👥 {patient.name}
              </h1>
              <p style={{
                fontSize: '15px',
                color: 'rgba(191, 219, 254, 0.8)',
                margin: '0',
                fontWeight: '500'
              }}>
                Patient Profile
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              borderTop: '1px solid rgba(96, 165, 250, 0.2)',
              paddingTop: '24px'
            }}>
              <div>
                <p style={{
                  fontSize: '12px',
                  fontWeight: '700',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  color: 'rgba(191, 219, 254, 0.8)',
                  margin: '0 0 8px 0'
                }}>
                  Health Number
                </p>
                <p style={{
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  margin: '0'
                }}>
                  {patient.healthNumber}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Patient Details View Component */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
            padding: '32px'
          }}
        >
          <PatientDetailsView
            patientId={patient.id}
            actions={actions}
            procedures={procedures}
            loading={isLoadingActions}
            onAddAction={handleAddAction}
            onDeleteAction={handleDeleteAction}
          />
        </motion.div>
      </div>
    </PageTransition>
  )
}
