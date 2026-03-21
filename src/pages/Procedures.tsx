import { useState } from 'react'
import { Procedure, CreateProcedureDto } from '../types/api'
import { Button, Alert, PageTransition } from '../components/common'
import { ProcedureForm, ProcedureList } from '../components/procedures'
import { useProcedures } from '../hooks'

export function Procedures() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deleteLoadingIds, setDeleteLoadingIds] = useState<Record<number, boolean>>({})
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const { procedures, loading, error, createProcedure, updateProcedure, deleteProcedure } = useProcedures()

  const handleOpenForm = (procedure?: Procedure) => {
    setSelectedProcedure(procedure)
    setIsFormOpen(true)
  }

  const handleSubmit = async (formData: CreateProcedureDto) => {
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      let success: boolean
      if (selectedProcedure) {
        success = await updateProcedure(selectedProcedure.id, formData)
        if (success) {
          setSuccessMessage('Procedure updated successfully')
        }
      } else {
        success = await createProcedure(formData)
        if (success) {
          setSuccessMessage('Procedure created successfully')
        }
      }

      if (success) {
        setTimeout(() => setSuccessMessage(null), 5000)
      }

      return success
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      setErrorMessage(errorMsg)
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (procedureId: number) => {
    if (!window.confirm('Are you sure you want to delete this procedure?')) {
      return
    }

    setDeleteLoadingIds(prev => ({ ...prev, [procedureId]: true }))
    setErrorMessage(null)

    try {
      const success = await deleteProcedure(procedureId)
      if (success) {
        setSuccessMessage('Procedure deleted successfully')
        setTimeout(() => setSuccessMessage(null), 5000)
      } else {
        setErrorMessage('Failed to delete procedure')
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      setErrorMessage(errorMsg)
    } finally {
      setDeleteLoadingIds(prev => ({ ...prev, [procedureId]: false }))
    }
  }

  return (
    <PageTransition>
      <div>
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '24px',
            marginBottom: '8px'
          }}>
            <div>
              <h1 style={{
                fontSize: '42px',
                fontWeight: '900',
                color: 'rgba(255, 255, 255, 0.98)',
                margin: '0',
                letterSpacing: '-1px'
              }}>🏥 Procedures</h1>
              <p style={{
                fontSize: '15px',
                color: 'rgba(191, 219, 254, 0.8)',
                margin: '8px 0 0 0',
                fontWeight: '500'
              }}>Create and manage medical procedures</p>
            </div>
            <Button variant="primary" onClick={() => handleOpenForm()} size="lg">
              ➕ New Procedure
            </Button>
          </div>
        </div>

      {successMessage && (
        <Alert
          type="success"
          message={successMessage}
          onClose={() => setSuccessMessage(null)}
        />
      )}

      {errorMessage && (
        <Alert
          type="error"
          message={errorMessage}
          onClose={() => setErrorMessage(null)}
        />
      )}

      <ProcedureList
        procedures={procedures}
        loading={loading}
        error={error}
        onEdit={handleOpenForm}
        onDelete={handleDelete}
        onDeleteLoading={deleteLoadingIds}
      />

      <ProcedureForm
        isOpen={isFormOpen}
        procedure={selectedProcedure}
        onClose={() => {
          setIsFormOpen(false)
          setSelectedProcedure(undefined)
        }}
        onSubmit={handleSubmit}
        isLoading={isSubmitting}
      />
      </div>
    </PageTransition>
  )
}
