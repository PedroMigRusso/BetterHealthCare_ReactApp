import { useState, useEffect } from 'react'
import { Patient, CreatePatientDto } from '../types/api'
import PatientService from '../services/patientService'

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await PatientService.getAllPatients()
      setPatients(data)
    } catch {
      setError('Failed to load patients')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const createPatient = async (patientData: CreatePatientDto): Promise<boolean> => {
    try {
      const newPatient = await PatientService.createPatient(patientData)
      setPatients(prev => [...prev, newPatient])
      return true
    } catch {
      return false
    }
  }

  const updatePatient = async (id: number, patientData: CreatePatientDto): Promise<boolean> => {
    try {
      const updated = await PatientService.updatePatient(id, patientData)
      setPatients(prev => prev.map(p => (p.id === id ? updated : p)))
      return true
    } catch {
      return false
    }
  }

  const deletePatient = async (id: number): Promise<boolean> => {
    try {
      await PatientService.deletePatient(id)
      setPatients(prev => prev.filter(p => p.id !== id))
      return true
    } catch {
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
    refetch: load,
  }
}
