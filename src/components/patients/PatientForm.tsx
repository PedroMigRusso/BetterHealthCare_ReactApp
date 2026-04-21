import { useState, useEffect } from 'react'
import { Patient, CreatePatientDto } from '../../types/api'
import { Input, Modal } from '../common'
import { Alert } from '../common'

interface PatientFormProps {
  isOpen: boolean
  patient?: Patient
  onClose: () => void
  onSubmit: (data: CreatePatientDto) => Promise<boolean>
  isLoading?: boolean
}

export function PatientForm({
  isOpen,
  patient,
  onClose,
  onSubmit,
  isLoading = false,
}: PatientFormProps) {
  const [formData, setFormData] = useState<CreatePatientDto>({
    name: '',
    healthNumber: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    if (patient) {
      setFormData({
        name: patient.name,
        healthNumber: patient.healthNumber,
      })
    } else {
      setFormData({
        name: '',
        healthNumber: '',
      })
    }
    setErrors({})
    setSubmitError(null)
  }, [patient, isOpen])

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.healthNumber.trim()) {
      newErrors.healthNumber = 'Health Number is required'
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
      setSubmitError('Failed to save patient. Please try again.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
      title={patient ? 'Edit Patient' : 'New Patient'}
      onClose={onClose}
      onConfirm={handleSubmit}
      confirmText={patient ? 'Update' : 'Create'}
      isLoading={isLoading}
    >
      {submitError && (
        <Alert type="error" message={submitError} onClose={() => setSubmitError(null)} />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <Input
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="John Doe"
        />

        <Input
          label="Health Number"
          name="healthNumber"
          value={formData.healthNumber}
          onChange={handleChange}
          error={errors.healthNumber}
          placeholder="NH123456789"
        />
      </div>
    </Modal>
  )
}
