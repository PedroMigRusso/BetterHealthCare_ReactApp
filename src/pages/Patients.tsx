import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Patient, CreatePatientDto } from '../types/api'
import { Button, Alert, PageTransition } from '../components/common'
import { PatientForm, PatientList } from '../components/patients'
import { usePatients } from '../hooks'

export function Patients() {
  const navigate = useNavigate()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<Patient | undefined>(undefined)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deleteLoadingIds, setDeleteLoadingIds] = useState<Record<number, boolean>>({})
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const { patients, loading, error, createPatient, updatePatient, deletePatient } = usePatients()

  // Filter patients based on search term
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.healthNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenForm = (patient?: Patient) => {
    setSelectedPatient(patient)
    setIsFormOpen(true)
  }

  const handleViewDetails = (patient: Patient) => {
    navigate(`/patients/${patient.id}`)
  }

  const handleSubmit = async (formData: CreatePatientDto) => {
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      let success: boolean
      if (selectedPatient) {
        success = await updatePatient(selectedPatient.id, formData)
        if (success) {
          setSuccessMessage('Patient updated successfully')
        }
      } else {
        success = await createPatient(formData)
        if (success) {
          setSuccessMessage('Patient created successfully')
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



  const handleDelete = async (patientId: number) => {
    if (!window.confirm('Are you sure you want to delete this patient?')) {
      return
    }

    setDeleteLoadingIds(prev => ({ ...prev, [patientId]: true }))
    setErrorMessage(null)

    try {
      const success = await deletePatient(patientId)
      if (success) {
        setSuccessMessage('Patient deleted successfully')
        setTimeout(() => setSuccessMessage(null), 5000)
      } else {
        setErrorMessage('Failed to delete patient')
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'An error occurred'
      setErrorMessage(errorMsg)
    } finally {
      setDeleteLoadingIds(prev => ({ ...prev, [patientId]: false }))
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
              }}>👥 Patients</h1>
              <p style={{
                fontSize: '15px',
                color: 'rgba(191, 219, 254, 0.8)',
                margin: '8px 0 0 0',
                fontWeight: '500'
              }}>Manage and view patient information</p>
            </div>
            <Button variant="primary" onClick={() => handleOpenForm()} size="lg">
              ➕ New Patient
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <div style={{ marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="🔍 Search by patient name or health number..."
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

      <PatientList
        patients={filteredPatients}
        loading={loading}
        error={error}
        onEdit={handleOpenForm}
        onDelete={handleDelete}
        onViewDetails={handleViewDetails}
        onDeleteLoading={deleteLoadingIds}
      />

      <PatientForm
        isOpen={isFormOpen}
        patient={selectedPatient}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
        isLoading={isSubmitting}
      />


      </div>
    </PageTransition>
  )
}
