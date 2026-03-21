import { useState, useEffect } from 'react'
import { CreatePatientActionDto, Procedure } from '../../types/api'
import { Button } from '../common/Button'
import { Input } from '../common/Input'
import { Modal } from '../common/Modal'

interface PatientActionsFormProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: CreatePatientActionDto) => void
  patientId: number
  procedures: Procedure[]
  isLoading?: boolean
}

export function PatientActionsForm({
  isOpen,
  onClose,
  onSubmit,
  patientId,
  procedures,
  isLoading = false,
}: PatientActionsFormProps) {
  const [procedureId, setProcedureId] = useState('')
  const [dateOfProcedure, setDateOfProcedure] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!isOpen) {
      setProcedureId('')
      setDateOfProcedure('')
      setErrors({})
    }
  }, [isOpen])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!procedureId) newErrors.procedureId = 'Procedure is required'
    if (!dateOfProcedure) newErrors.dateOfProcedure = 'Date is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validateForm()) return

    onSubmit({
      patientId,
      procedureId: parseInt(procedureId),
      dateOfProcedure,
    })

    setProcedureId('')
    setDateOfProcedure('')
    setErrors({})
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Patient Action">
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Procedure
          </label>
          <select
            value={procedureId}
            onChange={(e) => setProcedureId(e.target.value)}
            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.procedureId ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select a procedure</option>
            {procedures.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} ({p.type})
              </option>
            ))}
          </select>
          {errors.procedureId && <p className="text-red-500 text-sm mt-1">{errors.procedureId}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Date of Procedure
          </label>
          <Input
            type="date"
            value={dateOfProcedure}
            onChange={(e) => setDateOfProcedure(e.target.value)}
            error={errors.dateOfProcedure}
          />
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} loading={isLoading}>
          Add Action
        </Button>
      </div>
    </Modal>
  )
}
