import { useState } from 'react'
import { CreatePatientActionDto, Procedure } from '../../types/api'
import { Input } from '../common/Input'
import { Modal } from '../common/Modal'

interface PatientActionsFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreatePatientActionDto & { files?: File[] }) => void
  initialData?: any
  patients: any[]
  procedures: Procedure[]
  isLoading?: boolean
}

export function PatientActionsForm({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  patients,
  procedures,
  isLoading = false,
}: PatientActionsFormProps) {
  const [patientId, setPatientId] = useState(initialData?.patientId || '')
  const [procedureId, setProcedureId] = useState(initialData?.procedureId || '')
  const [dateOfProcedure, setDateOfProcedure] = useState(initialData?.dateOfProcedure || '')
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!patientId) newErrors.patientId = 'Patient is required'
    if (!procedureId) newErrors.procedureId = 'Procedure is required'
    if (!dateOfProcedure) newErrors.dateOfProcedure = 'Date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validateForm()) return

    onSubmit({
      patientId: parseInt(patientId),
      procedureId: parseInt(procedureId),
      dateOfProcedure,
      files: files.length > 0 ? files : undefined,
    })

    resetForm()
  }

  const resetForm = () => {
    setPatientId('')
    setProcedureId('')
    setDateOfProcedure('')
    setFiles([])
    setErrors({})
    onClose()
  }

  const removeFile = (index: number) => {
    setFiles(files.filter((_, i) => i !== index))
  }

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={resetForm} 
      title={initialData ? 'Edit Patient Action' : 'New Patient Action'}
      onConfirm={handleSubmit}
      confirmText={initialData ? 'Update' : 'Create'}
      isLoading={isLoading}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ width: '100%' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: 'white',
            marginBottom: '10px',
          }}>
            Patient
          </label>
          <select
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 16px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${errors.patientId ? 'rgba(244, 63, 94, 0.5)' : 'rgba(255, 255, 255, 0.3)'}`,
              borderRadius: '8px',
              color: 'white',
              fontSize: '16px',
              transition: 'all 200ms',
              outline: 'none',
            }}
          >
            <option value="" style={{ color: '#000' }}>Select a patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id} style={{ color: '#000' }}>
                {p.name}
              </option>
            ))}
          </select>
          {errors.patientId && (
            <p style={{
              marginTop: '8px',
              fontSize: '14px',
              color: 'rgba(244, 63, 94, 0.8)',
            }}>
              {errors.patientId}
            </p>
          )}
        </div>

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
            Medical Files
          </label>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            style={{
              width: '100%',
              padding: '10px 16px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              borderRadius: '8px',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '14px',
              transition: 'all 200ms',
              outline: 'none',
              cursor: 'pointer',
            }}
          />
          <p style={{
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.6)',
            marginTop: '8px',
          }}>
            You can attach medical files to this action
          </p>

          {files.length > 0 && (
            <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p style={{
                fontSize: '13px',
                fontWeight: '600',
                color: 'rgba(255, 255, 255, 0.9)',
                margin: 0,
              }}>
                Selected files:
              </p>
              {files.map((file, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  padding: '12px',
                  borderRadius: '6px',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  gap: '12px',
                }}>
                  <span style={{
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.9)',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}>
                    {file.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeFile(index)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'rgba(244, 63, 94, 0.9)',
                      fontSize: '14px',
                      cursor: 'pointer',
                      fontWeight: '500',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      transition: 'all 200ms',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(244, 63, 94, 0.15)';
                      e.currentTarget.style.color = 'rgba(244, 63, 94, 1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = 'rgba(244, 63, 94, 0.9)';
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}
