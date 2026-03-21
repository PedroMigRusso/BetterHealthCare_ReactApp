import { MedicalFile } from '../../types/api'
import { Modal } from '../common/Modal'
import { Button } from '../common/Button'
import { Alert } from '../common/Alert'

interface MedicalFilesModalProps {
  isOpen: boolean
  onClose: () => void
  files: MedicalFile[] | undefined
  procedureName?: string
  patientName?: string
  onUploadFile?: (file: File) => void
  isUploading?: boolean
}

export function MedicalFilesModal({
  isOpen,
  onClose,
  files = [],
  procedureName = '',
  patientName = '',
  onUploadFile,
  isUploading = false,
}: MedicalFilesModalProps) {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadFile?.(e.target.files[0])
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Medical Files">
      <div className="space-y-4">
        <div className="bg-gray-50 p-3 rounded">
          <p className="text-sm text-gray-600">
            <span className="font-medium">Patient:</span> {patientName}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-medium">Procedure:</span> {procedureName}
          </p>
        </div>

        {files && files.length > 0 ? (
          <div className="space-y-2">
            <h3 className="font-medium text-gray-900">Files</h3>
            {files.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{file.fileName}</p>
                  <p className="text-xs text-gray-500">
                    {file.uploadedAt && new Date(file.uploadedAt).toLocaleDateString()}
                  </p>
                </div>
                {file.fileUrl && (
                  <a
                    href={file.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                  >
                    Download
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <Alert type="info" message="No medical files have been uploaded for this action yet." />
        )}

        {onUploadFile && (
          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload New File</label>
            <input
              type="file"
              onChange={handleFileUpload}
              disabled={isUploading}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 disabled:bg-gray-100"
            />
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 mt-6">
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  )
}
