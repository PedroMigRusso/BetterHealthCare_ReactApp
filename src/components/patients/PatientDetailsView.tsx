import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PatientAction, Procedure } from '../../types/api'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

interface PatientDetailsViewProps {
  patientId: number
  actions: PatientAction[]
  procedures: Procedure[]
  loading: boolean
  onAddAction: (data: any) => Promise<boolean>
  onDeleteAction: (actionId: number) => Promise<boolean>
}

interface FileToUpload {
  name: string
  file: File
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function uploadFile(file: File): Promise<number> {
  const reader = new FileReader()
  return new Promise((resolve, reject) => {
    reader.onload = async () => {
      try {
        const base64 = (reader.result as string).split(',')[1]
        const response = await fetch(`${API_BASE_URL}/files`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fileName: file.name,
            base64: base64,
          }),
        })

        if (!response.ok) throw new Error('Failed to upload file')
        const data = await response.json()
        resolve(data.id)
      } catch (err) {
        reject(err)
      }
    }
    reader.readAsDataURL(file)
  })
}

export function PatientDetailsView({
  patientId,
  actions,
  procedures,
  loading,
  onAddAction,
  onDeleteAction,
}: PatientDetailsViewProps) {
  const navigate = useNavigate()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [isDeleting, setIsDeleting] = useState<Record<number, boolean>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [procedureId, setProcedureId] = useState('')
  const [dateOfProcedure, setDateOfProcedure] = useState('')
  const [filesToUpload, setFilesToUpload] = useState<FileToUpload[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const patientActions = actions.filter(a => a.patientId === patientId)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!procedureId) newErrors.procedureId = 'Procedure is required'
    if (!dateOfProcedure) newErrors.dateOfProcedure = 'Date is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setFilesToUpload(prev => [
      ...prev,
      ...files.map(file => ({ name: file.name, file }))
    ])
  }

  const removeFile = (index: number) => {
    setFilesToUpload(prev => prev.filter((_, i) => i !== index))
  }

  const handleAddAction = async () => {
    if (!validateForm()) return

    setIsSubmitting(true)
    try {
      // Upload files first
      const fileIds: number[] = []
      for (const { file } of filesToUpload) {
        try {
          const fileId = await uploadFile(file)
          fileIds.push(fileId)
        } catch (err) {
          setErrors(prev => ({...prev, files: `Failed to upload ${file.name}`}))
          setIsSubmitting(false)
          return
        }
      }

      // Then create action with file IDs
      const success = await onAddAction({
        patientId,
        procedureId: parseInt(procedureId),
        dateOfProcedure,
        filesId: fileIds,
      })

      if (success) {
        setProcedureId('')
        setDateOfProcedure('')
        setFilesToUpload([])
        setErrors({})
        setIsFormOpen(false)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteAction = async (actionId: number) => {
    if (!window.confirm('Delete this action?')) return

    setIsDeleting(prev => ({ ...prev, [actionId]: true }))
    await onDeleteAction(actionId)
    setIsDeleting(prev => ({ ...prev, [actionId]: false }))
  }

  const handleOpenActionDetails = (action: PatientAction) => {
    navigate(`/patients/${patientId}/actions/${action.id}`)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Add Action Form Section */}
      {isFormOpen ? (
        <div style={{
          backgroundColor: 'rgba(96, 165, 250, 0.12)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(96, 165, 250, 0.3)',
          borderRadius: '16px',
          padding: '24px',
        }}>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '700',
            color: 'rgba(255, 255, 255, 0.95)',
            marginBottom: '20px',
            margin: '0 0 20px 0',
          }}>
            Add New Action
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ width: '100%' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: 'white',
                marginBottom: '10px',
              }}>
                Procedure
              </label>
              <select
                value={procedureId}
                onChange={(e) => setProcedureId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 16px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(12px)',
                  border: `1px solid ${errors.procedureId ? 'rgba(244, 63, 94, 0.5)' : 'rgba(255, 255, 255, 0.3)'}`,
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '16px',
                  transition: 'all 200ms',
                  outline: 'none',
                }}
              >
                <option value="" style={{ color: '#000' }}>Select a procedure</option>
                {procedures.map((p) => (
                  <option key={p.id} value={p.id} style={{ color: '#000' }}>
                    {p.name} ({p.type})
                  </option>
                ))}
              </select>
              {errors.procedureId && (
                <p style={{
                  marginTop: '8px',
                  fontSize: '14px',
                  color: 'rgba(244, 63, 94, 0.8)',
                }}>
                  {errors.procedureId}
                </p>
              )}
            </div>

            <div>
              <Input
                type="date"
                label="Date of Procedure"
                value={dateOfProcedure}
                onChange={(e) => setDateOfProcedure(e.target.value)}
                error={errors.dateOfProcedure}
              />
            </div>

            <div style={{ width: '100%' }}>
              <label style={{
                display: 'block',
                fontSize: '14px',
                fontWeight: '600',
                color: 'white',
                marginBottom: '10px',
              }}>
                Medical Files (Optional)
              </label>
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                disabled={isSubmitting}
                style={{
                  display: 'block',
                  width: '100%',
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.6)',
                  padding: '8px',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  opacity: isSubmitting ? 0.6 : 1,
                }}
              />
              {errors.files && (
                <p style={{
                  marginTop: '8px',
                  fontSize: '14px',
                  color: 'rgba(244, 63, 94, 0.8)',
                }}>
                  {errors.files}
                </p>
              )}
            </div>

            {/* Selected Files List */}
            {filesToUpload.length > 0 && (
              <div style={{
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '8px',
                padding: '16px',
              }}>
                <p style={{
                  fontSize: '13px',
                  fontWeight: '600',
                  color: 'rgba(255, 255, 255, 0.9)',
                  marginBottom: '12px',
                  margin: '0 0 12px 0',
                }}>
                  Selected Files:
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {filesToUpload.map((f, idx) => (
                    <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '14px' }}>
                      <span style={{ color: 'rgba(255, 255, 255, 0.85)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {f.name}
                      </span>
                      <button
                        onClick={() => removeFile(idx)}
                        disabled={isSubmitting}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'rgba(244, 63, 94, 0.9)',
                          fontSize: '13px',
                          fontWeight: '600',
                          cursor: isSubmitting ? 'not-allowed' : 'pointer',
                          opacity: isSubmitting ? 0.6 : 1,
                          transition: 'all 200ms',
                          padding: '4px 8px',
                        }}
                        onMouseEnter={(e) => !isSubmitting && (e.currentTarget.style.color = 'rgba(244, 63, 94, 1)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(244, 63, 94, 0.9)')}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', paddingTop: '12px' }}>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setIsFormOpen(false)
                  setProcedureId('')
                  setDateOfProcedure('')
                  setFilesToUpload([])
                  setErrors({})
                }}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleAddAction}
                loading={isSubmitting}
              >
                Add Action {filesToUpload.length > 0 && `(${filesToUpload.length} files)`}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: 'rgba(255, 255, 255, 0.95)',
            margin: 0,
          }}>
            📋 Actions History
          </h3>
          <Button variant="primary" size="sm" onClick={() => setIsFormOpen(true)}>
            ➕ Add Action
          </Button>
        </div>
      )}

      {/* Actions Table */}
      {loading ? (
        <div style={{
          textAlign: 'center',
          padding: '32px 16px',
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: '14px',
        }}>
          Loading actions...
        </div>
      ) : patientActions.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '32px 16px',
          color: 'rgba(255, 255, 255, 0.5)',
        }}>
          <p style={{ margin: 0, fontSize: '14px' }}>No actions recorded for this patient yet</p>
        </div>
      ) : (
        <div style={{
          border: '1px solid rgba(96, 165, 250, 0.3)',
          borderRadius: '12px',
          overflow: 'hidden',
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
          }}>
            <thead>
              <tr style={{
                backgroundColor: 'rgba(96, 165, 250, 0.15)',
                borderBottom: '1px solid rgba(96, 165, 250, 0.3)',
                backdropFilter: 'blur(12px)',
              }}>
                <th style={{
                  padding: '16px',
                  textAlign: 'left',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Procedure
                </th>
                <th style={{
                  padding: '16px',
                  textAlign: 'left',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Type
                </th>
                <th style={{
                  padding: '16px',
                  textAlign: 'left',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Date
                </th>
                <th style={{
                  padding: '16px',
                  textAlign: 'center',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Files
                </th>
                <th style={{
                  padding: '16px',
                  textAlign: 'right',
                  fontSize: '13px',
                  fontWeight: '700',
                  color: 'rgba(96, 165, 250, 1)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                }}>
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {patientActions.map((action, index) => (
                <tr
                  key={action.id}
                  onClick={() => handleOpenActionDetails(action)}
                  style={{
                    backgroundColor: index % 2 === 0 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.06)',
                    borderBottom: '1px solid rgba(96, 165, 250, 0.15)',
                    cursor: 'pointer',
                    transition: 'background-color 200ms ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(96, 165, 250, 0.12)';
                    e.currentTarget.style.backdropFilter = 'blur(8px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'rgba(255, 255, 255, 0.03)' : 'rgba(255, 255, 255, 0.06)';
                    e.currentTarget.style.backdropFilter = 'none';
                  }}
                >
                  <td style={{
                    padding: '16px',
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontWeight: '500',
                  }}>
                    {action.procedure?.name || 'Unknown'}
                  </td>
                  <td style={{
                    padding: '16px',
                    fontSize: '14px',
                  }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '6px 12px',
                      backgroundColor: 'rgba(96, 165, 250, 0.2)',
                      color: 'rgba(96, 165, 250, 1)',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600',
                      border: '1px solid rgba(96, 165, 250, 0.3)',
                    }}>
                      {action.procedure?.type || 'Unknown'}
                    </span>
                  </td>
                  <td style={{
                    padding: '16px',
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.75)',
                  }}>
                    {new Date(action.dateOfProcedure).toLocaleDateString()}
                  </td>
                  <td style={{
                    padding: '16px',
                    textAlign: 'center',
                    fontSize: '14px',
                  }}>
                    {action.filesId && action.filesId.length > 0 ? (
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '6px 12px',
                        backgroundColor: 'rgba(34, 197, 94, 0.2)',
                        color: 'rgba(34, 197, 94, 1)',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: '600',
                        border: '1px solid rgba(34, 197, 94, 0.3)',
                        cursor: 'pointer',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.2)';
                      }}
                      >
                        📁 {action.filesId.length} file{action.filesId.length !== 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span style={{ color: 'rgba(255, 255, 255, 0.3)', fontSize: '16px' }}>
                        —
                      </span>
                    )}
                  </td>
                  <td style={{
                    padding: '16px',
                    textAlign: 'right',
                  }}>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteAction(action.id)
                      }}
                      loading={isDeleting[action.id]}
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
  )
}
