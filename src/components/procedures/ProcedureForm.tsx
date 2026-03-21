import { useState, useEffect } from 'react'
import { Procedure, CreateProcedureDto } from '../../types/api'
import { Input, Modal } from '../common'
import { Alert } from '../common'

interface ProcedureFormProps {
  isOpen: boolean
  procedure?: Procedure
  onClose: () => void
  onSubmit: (data: CreateProcedureDto) => Promise<boolean>
  isLoading?: boolean
}

const PROCEDURE_TYPES = ['Operation', 'Analysis', 'Consultation', 'Imaging', 'Test', 'Other']

export function ProcedureForm({
  isOpen,
  procedure,
  onClose,
  onSubmit,
  isLoading = false,
}: ProcedureFormProps) {
  const [formData, setFormData] = useState<CreateProcedureDto>({
    name: '',
    type: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    if (procedure) {
      setFormData({
        name: procedure.name,
        type: procedure.type,
      })
    } else {
      setFormData({
        name: '',
        type: '',
      })
    }
    setErrors({})
    setSubmitError(null)
  }, [procedure, isOpen])

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Procedure name is required'
    }

    if (!formData.type.trim()) {
      newErrors.type = 'Procedure type is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) {
      return
    }

    setSubmitError(null)
    const success = await onSubmit(formData)

    if (success) {
      onClose()
    } else {
      setSubmitError('Failed to save procedure. Please try again.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      title={procedure ? 'Edit Procedure' : 'New Procedure'}
      onClose={onClose}
      onConfirm={handleSubmit}
      confirmText={procedure ? 'Update' : 'Create'}
      isLoading={isLoading}
    >
      {submitError && (
        <Alert type="error" message={submitError} onClose={() => setSubmitError(null)} />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Input
          label="Procedure Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g., Operacao olhos"
          error={errors.name}
        />

        <div style={{ width: '100%' }}>
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: '600',
            color: 'white',
            marginBottom: '10px',
          }}>
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '10px 16px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(12px)',
              border: `1px solid ${errors.type ? 'rgba(244, 63, 94, 0.5)' : 'rgba(255, 255, 255, 0.3)'}`,
              borderRadius: '8px',
              color: 'white',
              fontSize: '16px',
              transition: 'all 200ms',
              outline: 'none',
            }}
          >
            <option value="" style={{ color: '#000' }}>Select a type</option>
            {PROCEDURE_TYPES.map(type => (
              <option key={type} value={type} style={{ color: '#000' }}>
                {type}
              </option>
            ))}
          </select>
          {errors.type && (
            <p style={{
              marginTop: '8px',
              fontSize: '14px',
              color: 'rgba(244, 63, 94, 0.8)',
            }}>
              {errors.type}
            </p>
          )}
        </div>
      </div>
    </Modal>
  )
}
