import api from './api'

export interface PatientAction {
  id: number
  patientId: number
  actionType: string
  description?: string
  actionDate?: string
  createdAt?: string
}

export interface CreatePatientActionDto {
  patientId: number
  actionType: string
  description?: string
  actionDate?: string
}

const PatientActionService = {
  getAllPatientActions: async () => {
    try {
      const response = await api.get<PatientAction[]>('/patientactions')
      return response.data
    } catch (error) {
      console.error('Error fetching patient actions:', error)
      throw error
    }
  },

  getPatientActionById: async (id: number) => {
    try {
      const response = await api.get<PatientAction>(`/patientactions/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching patient action ${id}:`, error)
      throw error
    }
  },

  getPatientActionsByPatient: async (patientId: number) => {
    try {
      const response = await api.get<PatientAction[]>(`/patientactions/patient/${patientId}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching actions for patient ${patientId}:`, error)
      throw error
    }
  },

  createPatientAction: async (action: CreatePatientActionDto) => {
    try {
      const response = await api.post<PatientAction>('/patientactions', action)
      return response.data
    } catch (error) {
      console.error('Error creating patient action:', error)
      throw error
    }
  },

  updatePatientAction: async (id: number, action: Partial<PatientAction>) => {
    try {
      const response = await api.put<PatientAction>(`/patientactions/${id}`, action)
      return response.data
    } catch (error) {
      console.error(`Error updating patient action ${id}:`, error)
      throw error
    }
  },

  deletePatientAction: async (id: number) => {
    try {
      await api.delete(`/patientactions/${id}`)
    } catch (error) {
      console.error(`Error deleting patient action ${id}:`, error)
      throw error
    }
  },
}

export default PatientActionService
