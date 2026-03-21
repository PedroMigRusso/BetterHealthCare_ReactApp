import { useState, useEffect } from 'react'
import { Procedure, CreateProcedureDto } from '../types/api'

export function useProcedures() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

  const fetchProcedures = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/Procedure`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Failed to fetch procedures')
      }

      const data = await response.json()
      setProcedures(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An error occurred'
      setError(message)
      console.error('Error fetching procedures:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProcedures()
  }, [])

  const createProcedure = async (procedureData: CreateProcedureDto): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/Procedure`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(procedureData),
      })

      if (!response.ok) {
        throw new Error('Failed to create procedure')
      }

      const newProcedure = await response.json()
      setProcedures([...procedures, newProcedure])
      return true
    } catch (err) {
      console.error('Error creating procedure:', err)
      return false
    }
  }

  const updateProcedure = async (id: number, procedureData: CreateProcedureDto): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/Procedure/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(procedureData),
      })

      if (!response.ok) {
        throw new Error('Failed to update procedure')
      }

      const updatedProcedure = await response.json()
      setProcedures(procedures.map(p => (p.id === id ? updatedProcedure : p)))
      return true
    } catch (err) {
      console.error('Error updating procedure:', err)
      return false
    }
  }

  const deleteProcedure = async (id: number): Promise<boolean> => {
    try {
      const response = await fetch(`${API_BASE_URL}/Procedure/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      })

      if (!response.ok) {
        throw new Error('Failed to delete procedure')
      }

      setProcedures(procedures.filter(p => p.id !== id))
      return true
    } catch (err) {
      console.error('Error deleting procedure:', err)
      return false
    }
  }

  return {
    procedures,
    loading,
    error,
    createProcedure,
    updateProcedure,
    deleteProcedure,
    refetch: fetchProcedures,
  }
}
