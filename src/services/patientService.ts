import api from './api'
import { Patient, CreatePatientDto } from '../types/api'

const PatientService = {
  getAllPatients: async (): Promise<Patient[]> => {
    const response = await api.get<Patient[]>('/patients')
    return response.data
  },

  getPatientById: async (id: number): Promise<Patient> => {
    const response = await api.get<Patient>(`/patients/${id}`)
    return response.data
  },

  createPatient: async (patient: CreatePatientDto): Promise<Patient> => {
    const response = await api.post<Patient>('/patients', patient)
    return response.data
  },

  updatePatient: async (id: number, patient: CreatePatientDto): Promise<Patient> => {
    const response = await api.put<Patient>(`/patients/${id}`, patient)
    return response.data
  },

  deletePatient: async (id: number): Promise<void> => {
    await api.delete(`/patients/${id}`)
  },
}

export default PatientService
