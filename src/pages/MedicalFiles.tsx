import { useState, useEffect } from 'react'
import { Button, Alert, PageTransition } from '../components/common'

interface MedicalFile {
  id: number
  fileName: string
  dateOfCreation?: string
  patientName?: string
  patientId?: number
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function MedicalFiles() {
  const [files, setFiles] = useState<MedicalFile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [downloadingId, setDownloadingId] = useState<number | null>(null)

  useEffect(() => {
    fetchAllFiles()
  }, [])

  const fetchAllFiles = async () => {
    setLoading(true)
    try {
      // Fetch all files
      const filesRes = await fetch(`${API_BASE_URL}/files`)
      if (filesRes.ok) {
        const allFiles = await filesRes.json()

        // Fetch patients to get names
        const patientsRes = await fetch(`${API_BASE_URL}/Patients`)
        const patients = patientsRes.ok ? await patientsRes.json() : []

        // Enrich files with patient and action info
        const enrichedFiles: MedicalFile[] = []
        for (const patient of patients) {
          const actionsRes = await fetch(`${API_BASE_URL}/patients/${patient.id}/actions`)
          if (actionsRes.ok) {
            const actions = await actionsRes.json()
            for (const action of actions) {
              if (action.filesId && action.filesId.length > 0) {
                for (const fileId of action.filesId) {
                  const file = allFiles.find((f: any) => f.id === fileId)
                  if (file) {
                    enrichedFiles.push({
                      ...file,
                      patientName: patient.name,
                      patientId: patient.id,
                    })
                  }
                }
              }
            }
          }
        }

        setFiles(enrichedFiles)
      }
    } catch (err) {
      console.error('Failed to fetch files:', err)
      setError('Failed to load medical files')
    } finally {
      setLoading(false)
    }
  }

  const handleDownloadFile = async (fileId: number, fileName: string) => {
    try {
      setDownloadingId(fileId)
      const response = await fetch(`${API_BASE_URL}/files/${fileId}`)
      if (!response.ok) throw new Error('Failed to download file')

      const data = await response.json()

      let downloadFileName = data.fileName || fileName

      if (!data.base64) {
        throw new Error('No file data available')
      }

      let base64String = data.base64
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
      setDownloadingId(null)
    }
  }

  const handleDeleteFile = async (fileId: number) => {
    if (!window.confirm('Are you sure you want to delete this file?')) return

    try {
      setDeletingId(fileId)
      const response = await fetch(`${API_BASE_URL}/files/${fileId}`, { method: 'DELETE' })
      if (response.ok) {
        setFiles(files.filter(f => f.id !== fileId))
      } else {
        setError('Failed to delete file')
      }
    } catch (err) {
      console.error('Error deleting file:', err)
      setError('Failed to delete file')
    } finally {
      setDeletingId(null)
    }
  }

  const filteredFiles = files.filter(file =>
    (file.fileName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.patientName?.toLowerCase().includes(searchTerm.toLowerCase())) ?? false
  )

  return (
    <PageTransition>
      <div>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '42px',
            fontWeight: '900',
            color: 'rgba(255, 255, 255, 0.98)',
            margin: '0',
            letterSpacing: '-1px'
          }}>📄 Medical Files</h1>
          <p style={{
            fontSize: '15px',
            color: 'rgba(191, 219, 254, 0.8)',
            margin: '8px 0 0 0',
            fontWeight: '500'
          }}>Manage and download patient medical documents</p>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError(null)} />}

        {/* Search Bar */}
        <div style={{ marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="🔍 Search by file name or patient name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 20px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(96, 165, 250, 0.4)',
              borderRadius: '14px',
              outline: 'none',
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: '15px',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              boxSizing: 'border-box'
            }}
            onFocus={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.7)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(59, 130, 246, 0.3)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.borderColor = 'rgba(96, 165, 250, 0.4)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
            }}
          />
        </div>

        {/* Statistics Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            marginBottom: '32px',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.3)',
              border: '1px solid rgba(59, 130, 246, 0.5)',
              borderRadius: '16px',
              padding: '24px',
            }}
          >
            <p
              style={{
                color: 'rgba(191, 219, 254, 1)',
                fontSize: '12px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Total Files
            </p>
            <p
              style={{
                fontSize: '32px',
                fontWeight: '900',
                marginTop: '8px',
                color: 'rgba(191, 219, 254, 1)',
              }}
            >
              {files.length}
            </p>
            <p
              style={{
                color: 'rgba(191, 219, 254, 0.8)',
                fontSize: '12px',
                marginTop: '12px',
                fontWeight: '500',
              }}
            >
              All documents in system
            </p>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(34, 197, 94, 0.3)',
              border: '1px solid rgba(34, 197, 94, 0.5)',
              borderRadius: '16px',
              padding: '24px',
            }}
          >
            <p
              style={{
                color: 'rgba(187, 247, 208, 1)',
                fontSize: '12px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Patients with Files
            </p>
            <p
              style={{
                fontSize: '32px',
                fontWeight: '900',
                marginTop: '8px',
                color: 'rgba(187, 247, 208, 1)',
              }}
            >
              {new Set(files.map(f => f.patientId)).size}
            </p>
            <p
              style={{
                color: 'rgba(187, 247, 208, 0.8)',
                fontSize: '12px',
                marginTop: '12px',
                fontWeight: '500',
              }}
            >
              With medical documents
            </p>
          </div>
          <div
            style={{
              backgroundColor: 'rgba(168, 85, 247, 0.3)',
              border: '1px solid rgba(168, 85, 247, 0.5)',
              borderRadius: '16px',
              padding: '24px',
            }}
          >
            <p
              style={{
                color: 'rgba(233, 213, 255, 1)',
                fontSize: '12px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Search Results
            </p>
            <p
              style={{
                fontSize: '32px',
                fontWeight: '900',
                marginTop: '8px',
                color: 'rgba(233, 213, 255, 1)',
              }}
            >
              {filteredFiles.length}
            </p>
            <p
              style={{
                color: 'rgba(233, 213, 255, 0.8)',
                fontSize: '12px',
                marginTop: '12px',
                fontWeight: '500',
              }}
            >
              Matching current search
            </p>
          </div>
        </div>

      {/* Files Table */}
      {loading ? (
        <div
          style={{
            textAlign: 'center',
            paddingTop: '48px',
            paddingBottom: '48px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          <p
            style={{
              fontSize: '18px',
              color: 'rgba(255, 255, 255, 0.6)',
              fontWeight: '500',
            }}
          >
            ⏳ Loading medical files...
          </p>
        </div>
      ) : filteredFiles.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            paddingTop: '64px',
            paddingBottom: '64px',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            border: '2px dashed rgba(255, 255, 255, 0.2)',
          }}
        >
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>📁</div>
          <p
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: 'rgba(255, 255, 255, 0.95)',
              marginBottom: '8px',
            }}
          >
            No medical files found
          </p>
          <p
            style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontWeight: '500',
            }}
          >
            Files will appear here when patients have actions with attachments
          </p>
        </div>
      ) : (
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            overflow: 'hidden',
          }}
        >
          <table style={{ width: '100%' }}>
            <thead>
              <tr
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderBottom: '2px solid rgba(255, 255, 255, 0.2)',
                }}
              >
                <th
                  style={{
                    padding: '16px 32px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  File Name
                </th>
                <th
                  style={{
                    padding: '16px 32px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  Patient
                </th>
                <th
                  style={{
                    padding: '16px 32px',
                    textAlign: 'left',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  Date
                </th>
                <th
                  style={{
                    padding: '16px 32px',
                    textAlign: 'right',
                    fontSize: '14px',
                    fontWeight: 'bold',
                    color: 'rgba(255, 255, 255, 0.95)',
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredFiles.map((file) => (
                <tr
                  key={file.id}
                  style={{
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                    transition: 'background-color 200ms',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                      'rgba(255, 255, 255, 0.05)'
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                      'transparent'
                  }}
                >
                  <td style={{ padding: '20px 32px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                      }}
                    >
                      <div
                        style={{
                          width: '40px',
                          height: '40px',
                          backgroundColor: 'rgba(59, 130, 246, 0.3)',
                          borderRadius: '8px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <span style={{ fontSize: '18px' }}>📄</span>
                      </div>
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: '600',
                          color: 'rgba(255, 255, 255, 0.95)',
                        }}
                      >
                        {file.fileName || `File ${file.id}`}
                      </span>
                    </div>
                  </td>
                  <td
                    style={{
                      padding: '20px 32px',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: 'rgba(255, 255, 255, 0.8)',
                    }}
                  >
                    {file.patientName || 'Unknown'}
                  </td>
                  <td
                    style={{
                      padding: '20px 32px',
                      fontSize: '14px',
                      color: 'rgba(255, 255, 255, 0.7)',
                    }}
                  >
                    {file.dateOfCreation
                      ? new Date(file.dateOfCreation).toLocaleDateString()
                      : '—'}
                  </td>
                  <td
                    style={{
                      padding: '20px 32px',
                      textAlign: 'right',
                      display: 'flex',
                      gap: '12px',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        handleDownloadFile(file.id, file.fileName || `file-${file.id}`)
                      }
                      loading={downloadingId === file.id}
                    >
                      ⬇️ Download
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteFile(file.id)}
                      loading={deletingId === file.id}
                    >
                      🗑️ Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </PageTransition>
  )
}
