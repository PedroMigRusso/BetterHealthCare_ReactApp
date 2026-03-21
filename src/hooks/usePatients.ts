import { useState, useEffect } from 'react'
import { Patient, CreatePatientDto } from '../types/api'
import { useFetch } from './useFetch'

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const { data, error, loading, execute } = useFetch<Patient[]>('/patients')

  // Initial fetch - runs only once
  useEffect(() => {
    execute()
  }, []) // Empty dependency array - run only once on mount

  // Update patients when data arrives
  useEffect(() => {
    if (data) {
      setPatients(data)
    }
  }, [data])

  const createPatient = async (patientData: CreatePatientDto): Promise<boolean> => {
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
    try {
      const response = await fetch(`${API_BASE_URL}/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patientData),
      })

      if (!response.ok) {
        throw new Error('Failed to create patient')
      }

      const newPatient = await response.json()
      setPatients([...patients, newPatient])
      return true
    } catch (err) {
      console.error('Error creating patient:', err)
      return false
    }
  }

  const updatePatient = async (id: number, patientData: CreatePatientDto): Promise<boolean> => {
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patientData),
      })

      if (!response.ok) {
        throw new Error('Failed to update patient')
      }

      const updatedPatient = await response.json()
      setPatients(patients.map(p => (p.id === id ? updatedPatient : p)))
      return true
    } catch (err) {
      console.error('Error updating patient:', err)
      return false
    }
  }

  const deletePatient = async (id: number): Promise<boolean> => {
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
    try {
      const response = await fetch(`${API_BASE_URL}/patients/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Failed to delete patient')
      }

      setPatients(patients.filter(p => p.id !== id))
      return true
    } catch (err) {
      console.error('Error deleting patient:', err)
      return false
    }
  }

  return {
    patients,
    loading,
    error,
    createPatient,
    updatePatient,
    deletePatient,
    refetch: execute,
  }
}
