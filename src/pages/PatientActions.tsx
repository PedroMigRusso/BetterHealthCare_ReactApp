import { useState } from 'react'
import { Button } from '../components/common'
import { Alert } from '../components/common'
import { PatientActionsForm, PatientActionsList, MedicalFilesModal } from '../components/patientActions'
import { usePatientActions, usePatients, useProcedures } from '../hooks'
import { PatientAction, CreatePatientActionDto } from '../types/api'

export function PatientActions() {
  const { actions, loading, error, createAction, updateAction, deleteAction } = usePatientActions()
  const { patients } = usePatients()
  const { procedures } = useProcedures()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedAction, setSelectedAction] = useState<PatientAction | null>(null)
  const [isFilesModalOpen, setIsFilesModalOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleCreateAction = async (data: CreatePatientActionDto & { files?: File[] }) => {
    const success = await createAction(data)
    if (success) {
      setSuccessMessage('Patient action created successfully!')
      setIsFormOpen(false)
      setTimeout(() => setSuccessMessage(''), 3000)
    } else {
      setErrorMessage('Failed to create patient action')
      setTimeout(() => setErrorMessage(''), 3000)
    }
  }

  const handleUpdateAction = async (data: CreatePatientActionDto & { files?: File[] }) => {
    if (!selectedAction) return

    const success = await updateAction(selectedAction.id, data)
    if (success) {
      setSuccessMessage('Patient action updated successfully!')
      setSelectedAction(null)
      setIsFormOpen(false)
      setTimeout(() => setSuccessMessage(''), 3000)
    } else {
      setErrorMessage('Failed to update patient action')
      setTimeout(() => setErrorMessage(''), 3000)
    }
  }

  const handleDeleteAction = async (id: number) => {
    const success = await deleteAction(id)
    if (success) {
      setSuccessMessage('Patient action deleted successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
    } else {
      setErrorMessage('Failed to delete patient action')
      setTimeout(() => setErrorMessage(''), 3000)
    }
  }

  const handleEditAction = (action: PatientAction) => {
    setSelectedAction(action)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setSelectedAction(null)
    setIsFormOpen(false)
  }

  const handleViewFiles = (action: PatientAction) => {
    setSelectedAction(action)
    setIsFilesModalOpen(true)
  }

  return (
    <div>
      {successMessage && (
        <Alert type="success" message={successMessage} />
      )}
      {errorMessage && (
        <Alert type="error" message={errorMessage} />
      )}

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Patient Actions</h1>
        <Button
          variant="primary"
          onClick={() => {
            setSelectedAction(null)
            setIsFormOpen(true)
          }}
        >
          + New Action
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <PatientActionsList
          actions={actions}
          loading={loading}
          error={error}
          onEdit={handleEditAction}
          onDelete={handleDeleteAction}
          onViewFiles={handleViewFiles}
        />
      </div>

      <PatientActionsForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={selectedAction ? handleUpdateAction : handleCreateAction}
        initialData={selectedAction}
        patients={patients}
        procedures={procedures}
      />

      {selectedAction && (
        <MedicalFilesModal
          isOpen={isFilesModalOpen}
          onClose={() => {
            setIsFilesModalOpen(false)
            setSelectedAction(null)
          }}
          files={selectedAction.medicalFiles}
          procedureName={selectedAction.procedureName}
          patientName={selectedAction.patientName}
        />
      )}
    </div>
  )
}
