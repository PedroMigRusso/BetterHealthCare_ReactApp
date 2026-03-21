import api from './api'

export interface MedicalFile {
  id: number
  patientId: number
  fileName: string
  fileData?: string
  description?: string
  uploadDate?: string
  createdAt?: string
}

export interface CreateMedicalFileDto {
  patientId: number
  fileName: string
  fileData?: string
  description?: string
}

const MedicalFileService = {
  getAllMedicalFiles: async () => {
    try {
      const response = await api.get<MedicalFile[]>('/medicalfiles')
      return response.data
    } catch (error) {
      console.error('Error fetching medical files:', error)
      throw error
    }
  },

  getMedicalFileById: async (id: number) => {
    try {
      const response = await api.get<MedicalFile>(`/medicalfiles/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching medical file ${id}:`, error)
      throw error
    }
  },

  getMedicalFilesByPatient: async (patientId: number) => {
    try {
      const response = await api.get<MedicalFile[]>(`/medicalfiles/patient/${patientId}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching medical files for patient ${patientId}:`, error)
      throw error
    }
  },

  createMedicalFile: async (file: CreateMedicalFileDto) => {
    try {
      const response = await api.post<MedicalFile>('/medicalfiles', file)
      return response.data
    } catch (error) {
      console.error('Error creating medical file:', error)
      throw error
    }
  },

  updateMedicalFile: async (id: number, file: Partial<MedicalFile>) => {
    try {
      const response = await api.put<MedicalFile>(`/medicalfiles/${id}`, file)
      return response.data
    } catch (error) {
      console.error(`Error updating medical file ${id}:`, error)
      throw error
    }
  },

  deleteMedicalFile: async (id: number) => {
    try {
      await api.delete(`/medicalfiles/${id}`)
    } catch (error) {
      console.error(`Error deleting medical file ${id}:`, error)
      throw error
    }
  },
}

export default MedicalFileService
