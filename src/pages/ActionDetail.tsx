import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PatientAction, Patient } from '../types/api'
import { Button, Alert } from '../components/common'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function ActionDetail() {
  const { patientId, actionId } = useParams<{ patientId: string; actionId: string }>()
  const navigate = useNavigate()
  const [action, setAction] = useState<PatientAction | null>(null)
  const [patient, setPatient] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [downloadingFileId, setDownloadingFileId] = useState<number | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        // Fetch patient
        const patientRes = await fetch(`${API_BASE_URL}/Patients/${patientId}`)
        if (patientRes.ok) {
          setPatient(await patientRes.json())
        }

        // Fetch action
        const actionRes = await fetch(`${API_BASE_URL}/patients/${patientId}/actions/${actionId}`)
        if (actionRes.ok) {
          setAction(await actionRes.json())
        } else {
          setError('Action not found')
        }
      } catch (err) {
        setError('Failed to load action details')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if (patientId && actionId) {
      fetchData()
    }
  }, [patientId, actionId])

  const handleDownloadFile = async (fileId: number) => {
    try {
      setDownloadingFileId(fileId)
      const response = await fetch(`${API_BASE_URL}/files/${fileId}`)
      if (!response.ok) throw new Error('Failed to download file')

      const data = await response.json()

      // Use the fileName from API, fallback to constructed name with ID
      let downloadFileName = data.fileName || `file-${fileId}`

      // Check if we have valid base64 data
      if (!data.base64) {
        throw new Error('No file data available')
      }

      // Convert base64 to blob
      let base64String = data.base64
      
      // Handle data URLs (base64 with prefix)
      if (base64String.includes(',')) {
        base64String = base64String.split(',')[1]
      }

      const byteCharacters = atob(base64String)
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      const blob = new Blob([byteArray])

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = downloadFileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Error downloading file:', err)
      setError('Failed to download file')
    } finally {
      setDownloadingFileId(null)
    }
  }

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
        }}
      >
        <p style={{ fontSize: '18px', color: 'rgba(255, 255, 255, 0.7)' }}>
          Loading action details...
        </p>
      </div>
    )
  }

  if (error || !action) {
    return (
      <div>
        <button
          onClick={() => navigate(`/patients`)}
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
        <Alert
          type="error"
          message={error || 'Action not found'}
          onClose={() => setError(null)}
        />
      </div>
    )
  }

  const procedure = action?.procedure

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <button
          onClick={() => navigate(`/patients`)}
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
        <h1
          style={{
            fontSize: '36px',
            fontWeight: 'bold',
            color: 'rgba(255, 255, 255, 0.95)',
          }}
        >
          📋 {procedure?.name || 'Unknown Procedure'}
        </h1>
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', marginTop: '8px' }}>
          Action details and associated medical documents
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '24px',
        }}
      >
        {/* Patient Information */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            padding: '32px',
          }}
        >
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            👤 Patient Info
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Name
              </p>
              <p
                style={{
                  fontSize: '20px',
                  fontWeight: 'bold',
                  color: 'rgba(255, 255, 255, 0.95)',
                  marginTop: '8px',
                }}
              >
                {patient?.name || 'N/A'}
              </p>
            </div>
            <div
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                paddingTop: '16px',
              }}
            >
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Health Number
              </p>
              <p
                style={{
                  fontSize: '18px',
                  fontFamily: 'monospace',
                  color: 'rgba(191, 219, 254, 1)',
                  marginTop: '8px',
                  backgroundColor: 'rgba(59, 130, 246, 0.2)',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                }}
              >
                {patient?.healthNumber || 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Information */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            padding: '32px',
            gridColumn: 'span 2',
          }}
        >
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            🏥 Procedure Details
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Procedure Name
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginTop: '8px',
                }}
              >
                <p
                  style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  {procedure?.name || 'Unknown'}
                </p>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    paddingLeft: '16px',
                    paddingRight: '16px',
                    paddingTop: '8px',
                    paddingBottom: '8px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    backgroundColor: 'rgba(59, 130, 246, 0.3)',
                    color: 'rgba(191, 219, 254, 1)',
                    border: '1px solid rgba(59, 130, 246, 0.5)',
                  }}
                >
                  {procedure?.type || 'Unknown'}
                </span>
              </div>
            </div>
            <div
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                paddingTop: '24px',
              }}
            >
              <p
                style={{
                  fontSize: '12px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.6)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}
              >
                Date of Procedure
              </p>
              <p
                style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.95)',
                  marginTop: '8px',
                }}
              >
                📅{' '}
                {new Date(action.dateOfProcedure).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Medical Files */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '16px',
            padding: '32px',
            gridColumn: 'span 3',
          }}
        >
          <h2
            style={{
              fontSize: '18px',
              fontWeight: 'bold',
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            📄 Medical Files
          </h2>
          {action.filesId && action.filesId.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px',
              }}
            >
              {action.filesId.map((fileId, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    padding: '20px',
                    border: '2px solid rgba(255, 255, 255, 0.15)',
                    transition: 'all 200ms',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.backgroundColor = 'rgba(255, 255, 255, 0.12)'
                    el.style.borderColor = 'rgba(59, 130, 246, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement
                    el.style.backgroundColor = 'rgba(255, 255, 255, 0.08)'
                    el.style.borderColor = 'rgba(255, 255, 255, 0.15)'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '16px',
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        backgroundColor: 'rgba(59, 130, 246, 0.3)',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                      }}
                    >
                      <span style={{ fontSize: '24px' }}>📄</span>
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: '14px',
                          fontWeight: 'bold',
                          color: 'rgba(255, 255, 255, 0.95)',
                        }}
                      >
                        Document {idx + 1}
                      </p>
                      <p
                        style={{
                          fontSize: '12px',
                          color: 'rgba(255, 255, 255, 0.5)',
                          fontFamily: 'monospace',
                        }}
                      >
                        ID: {fileId}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleDownloadFile(fileId)}
                    loading={downloadingFileId === fileId}
                    style={{ flexShrink: 0 }}
                  >
                    ⬇️ Download
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                paddingTop: '48px',
                paddingBottom: '48px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                borderRadius: '12px',
                border: '2px dashed rgba(255, 255, 255, 0.2)',
              }}
            >
              <p style={{ fontSize: '48px', marginBottom: '12px' }}>📁</p>
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontWeight: '500',
                }}
              >
                No files attached to this action
              </p>
              <p
                style={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '14px',
                  marginTop: '8px',
                }}
              >
                Files will appear here once they are added
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
