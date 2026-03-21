import api from './api'

export interface Patient {
  id: number
  name: string
  email: string
  phone?: string
  dateOfBirth?: string
  address?: string
  createdAt?: string
  updatedAt?: string
}

export interface CreatePatientDto {
  name: string
  email: string
  phone?: string
  dateOfBirth?: string
  address?: string
}

const PatientService = {
  // Get all patients
  getAllPatients: async () => {
    try {
      const response = await api.get<Patient[]>('/patients')
      return response.data
    } catch (error) {
      console.error('Error fetching patients:', error)
      throw error
    }
  },

  // Get patient by ID
  getPatientById: async (id: number) => {
    try {
      const response = await api.get<Patient>(`/patients/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching patient ${id}:`, error)
      throw error
    }
  },

  // Create new patient
  createPatient: async (patient: CreatePatientDto) => {
    try {
      const response = await api.post<Patient>('/patients', patient)
      return response.data
    } catch (error) {
      console.error('Error creating patient:', error)
      throw error
    }
  },

  // Update patient
  updatePatient: async (id: number, patient: Partial<Patient>) => {
    try {
      const response = await api.put<Patient>(`/patients/${id}`, patient)
      return response.data
    } catch (error) {
      console.error(`Error updating patient ${id}:`, error)
      throw error
    }
  },

  // Delete patient
  deletePatient: async (id: number) => {
    try {
      await api.delete(`/patients/${id}`)
    } catch (error) {
      console.error(`Error deleting patient ${id}:`, error)
      throw error
    }
  },
}

export default PatientService
