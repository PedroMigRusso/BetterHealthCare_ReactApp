import { useState, useEffect } from 'react'
import { PatientAction, CreatePatientActionDto, Patient } from '../types/api'

export function usePatientActions() {
  const [actions, setActions] = useState<PatientAction[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  const fetchActions = async () => {
    setLoading(true)
    setError(null)
    try {
      // First fetch all patients
      const patientsResponse = await fetch(`${API_BASE_URL}/Patients`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!patientsResponse.ok) {
        throw new Error('Failed to fetch patients')
      }

      const patients: Patient[] = await patientsResponse.json()

      // Then fetch actions for each patient
      const allActions: PatientAction[] = []
      for (const patient of patients) {
        try {
          const actionsResponse = await fetch(`${API_BASE_URL}/patients/${patient.id}/actions`, {
            method: 'GET',
            headers: { 'Content-Type': 'application/json' },
          })

          if (actionsResponse.ok) {
            const patientActions: PatientAction[] = await actionsResponse.json()
            // Enrich actions with patient name
            const enrichedActions = patientActions.map(a => ({
              ...a,
              patientName: patient.name,
            }))
            allActions.push(...enrichedActions)
          }
        } catch (err) {
          console.error(`Error fetching actions for patient ${patient.id}:`, err)
        }
      }

      setActions(allActions)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred'
      setError(message)
      console.error('Error fetching patient actions:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchActions()
  }, [])

  const createAction = async (actionData: CreatePatientActionDto): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${actionData.patientId}/actions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(actionData),
      })

      if (!response.ok) {
        throw new Error('Failed to create patient action')
      }

      const newAction = await response.json()
      setActions([...actions, newAction])
      return true
    } catch (err) {
      console.error('Error creating patient action:', err)
      return false
    }
  }

  const updateAction = async (id: number, actionData: CreatePatientActionDto): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${actionData.patientId}/actions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(actionData),
      })

      if (!response.ok) {
        throw new Error('Failed to update patient action')
      }

      const updatedAction = await response.json()
      setActions(actions.map(a => (a.id === id ? updatedAction : a)))
      return true
    } catch (err) {
      console.error('Error updating patient action:', err)
      return false
    }
  }

  const deleteAction = async (id: number): Promise<boolean> => {
    try {
      // Find the patient ID for this action
      const action = actions.find(a => a.id === id)
      if (!action) throw new Error('Action not found')

      const response = await fetch(`${API_BASE_URL}/patients/${action.patientId}/actions/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Failed to delete patient action')
      }

      setActions(actions.filter(a => a.id !== id))
      return true
    } catch (err) {
      console.error('Error deleting patient action:', err)
      return false
    }
  }

  const uploadFile = async (patientId: number, file: File): Promise<boolean> => {
    try {
      const formData = new FormData()
      formData.append('patientId', patientId.toString())
      formData.append('file', file)

      const response = await fetch(`${API_BASE_URL}/medicalfiles/upload`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to upload file')
      }

      return true
    } catch (err) {
      console.error('Error uploading file:', err)
      return false
    }
  }

  return {
    actions,
    loading,
    error,
    createAction,
    updateAction,
    deleteAction,
    uploadFile,
    refetch: fetchActions,
  }
}
