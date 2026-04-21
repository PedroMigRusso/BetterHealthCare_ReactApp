import { createContext, useContext, useEffect, useState } from 'react'
import { API_BASE_URL } from '../services/api'

interface ApiContextType {
  isConnected: boolean
  isChecking: boolean
}

const ApiContext = createContext<ApiContextType | undefined>(undefined)

export function ApiProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false)
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/health`, { method: 'GET' })
        setIsConnected(response.ok)
      } catch {
        setIsConnected(false)
      } finally {
        setIsChecking(false)
      }
    }

    checkConnection()
    const interval = setInterval(checkConnection, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <ApiContext.Provider value={{ isConnected, isChecking }}>
      {children}
    </ApiContext.Provider>
  )
}

export function useApi() {
  const context = useContext(ApiContext)
  if (context === undefined) {
    throw new Error('useApi must be used within an ApiProvider')
  }
  return context
}
