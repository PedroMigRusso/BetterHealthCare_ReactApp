import api from './api'

export interface Procedure {
  id: number
  name: string
  description?: string
  cost?: number
  duration?: number
  createdAt?: string
}

export interface CreateProcedureDto {
  name: string
  description?: string
  cost?: number
  duration?: number
}

const ProcedureService = {
  getAllProcedures: async () => {
    try {
      const response = await api.get<Procedure[]>('/procedures')
      return response.data
    } catch (error) {
      console.error('Error fetching procedures:', error)
      throw error
    }
  },

  getProcedureById: async (id: number) => {
    try {
      const response = await api.get<Procedure>(`/procedures/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching procedure ${id}:`, error)
      throw error
    }
  },

  createProcedure: async (procedure: CreateProcedureDto) => {
    try {
      const response = await api.post<Procedure>('/procedures', procedure)
      return response.data
    } catch (error) {
      console.error('Error creating procedure:', error)
      throw error
    }
  },

  updateProcedure: async (id: number, procedure: Partial<Procedure>) => {
    try {
      const response = await api.put<Procedure>(`/procedures/${id}`, procedure)
      return response.data
    } catch (error) {
      console.error(`Error updating procedure ${id}:`, error)
      throw error
    }
  },

  deleteProcedure: async (id: number) => {
    try {
      await api.delete(`/procedures/${id}`)
    } catch (error) {
      console.error(`Error deleting procedure ${id}:`, error)
      throw error
    }
  },
}

export default ProcedureService
