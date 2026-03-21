import { PatientAction, Procedure } from '../../types/api'
import { Button } from '../common/Button'

interface ActionDetailsModalProps {
  isOpen: boolean
  action: PatientAction | null
  procedures: Procedure[]
  onClose: () => void
}

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export function ActionDetailsModal({
  isOpen,
  action,
  procedures,
  onClose,
}: ActionDetailsModalProps) {
  if (!isOpen || !action) return null

  const handleDownloadFile = async (fileId: number, fileName?: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/files/${fileId}`)
      if (!response.ok) throw new Error('Failed to download file')

      const data = await response.json()
      
      // Convert base64 to blob
      const base64String = data.base64
      const byteCharacters = atob(base64String)
      const byteNumbers = new Array(byteCharacters.length)
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i)
      }
      const byteArray = new Uint8Array(byteNumbers)
      const blob = new Blob([byteArray])

      // Create download link
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = fileName || `file-${fileId}`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Error downloading file:', err)
      alert('Failed to download file')
    }
  }

  const procedure = procedures.find(p => p.id === action.procedureId)

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{procedure?.name || 'Unknown Procedure'}</h2>
            <p className="text-sm text-gray-600 mt-1">{procedure?.type || 'Unknown Type'}</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Date Information */}
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm font-medium text-gray-700">Date of Procedure</p>
            <p className="text-lg text-gray-900 mt-1">
              {new Date(action.dateOfProcedure).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          {/* Files Section */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Medical Files</h3>
            {action.filesId && action.filesId.length > 0 ? (
              <div className="space-y-2">
                {action.filesId.map((fileId, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-gray-50 rounded-lg p-4 border border-gray-200 hover:bg-gray-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                        <span className="text-blue-600 text-lg">📄</span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">File {idx + 1}</p>
                        <p className="text-xs text-gray-500">ID: {fileId}</p>
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => handleDownloadFile(fileId, `file-${fileId}`)}
                    >
                      Download
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No files attached to this action</p>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t p-4 flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
