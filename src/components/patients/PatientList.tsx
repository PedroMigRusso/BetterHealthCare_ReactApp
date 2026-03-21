import { Patient } from '../../types/api'
import { Button } from '../common'

interface PatientListProps {
  patients: Patient[]
  loading: boolean
  error: string | null
  onEdit: (patient: Patient) => void
  onDelete: (patientId: number) => void
  onViewDetails: (patient: Patient) => void
  onDeleteLoading?: Record<number, boolean>
}

export function PatientList({
  patients,
  loading,
  error,
  onEdit,
  onDelete,
  onViewDetails,
  onDeleteLoading = {},
}: PatientListProps) {
  if (loading) {
    return (
      <div 
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }}
        className="rounded-lg shadow p-6 text-center"
      >
        <p style={{ color: 'rgba(255, 255, 255, 0.6)' }}>Loading patients...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div 
        style={{
          backgroundColor: 'rgba(239, 68, 68, 0.2)',
          backdropFilter: 'blur(12px)',
          borderLeft: '4px solid rgb(248, 113, 113)',
        }}
        className="p-4 rounded"
      >
        <p style={{ color: 'rgba(254, 202, 202, 1)' }}>Error loading patients: {error}</p>
      </div>
    )
  }

  if (patients.length === 0) {
    return (
      <div 
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        }}
        className="rounded-lg shadow p-6 text-center"
      >
        <p style={{ color: 'rgba(255, 255, 255, 0.7)' }} className="text-lg">No patients found</p>
        <p style={{ color: 'rgba(255, 255, 255, 0.5)' }} className="text-sm mt-1">Create your first patient to get started</p>
      </div>
    )
  }

  return (
    <div 
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(96, 165, 250, 0.3)',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr 
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              borderBottom: '2px solid rgba(96, 165, 250, 0.4)',
            }}
          >
            <th style={{
              padding: '18px 32px',
              textAlign: 'left',
              fontSize: '13px',
              fontWeight: '700',
              color: 'rgba(191, 219, 254, 0.95)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>Name</th>
            <th style={{
              padding: '18px 32px',
              textAlign: 'left',
              fontSize: '13px',
              fontWeight: '700',
              color: 'rgba(191, 219, 254, 0.95)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>Health Number</th>
            <th style={{
              padding: '18px 32px',
              textAlign: 'left',
              fontSize: '13px',
              fontWeight: '700',
              color: 'rgba(191, 219, 254, 0.95)',
              textTransform: 'uppercase',
              letterSpacing: '0.5px'
            }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr 
              key={patient.id} 
              style={{
                borderBottom: '1px solid rgba(96, 165, 250, 0.15)',
                transition: 'all 0.2s ease',
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.2)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <td style={{ padding: '18px 32px', color: 'rgba(255, 255, 255, 0.9)', fontSize: '15px', fontWeight: '500' }}>{patient.name}</td>
              <td style={{ padding: '18px 32px', color: 'rgba(191, 219, 254, 0.8)', fontSize: '14px' }}>{patient.healthNumber}</td>
              <td style={{ padding: '18px 32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onViewDetails(patient)}
                  >
                    View
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(patient)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(patient.id)}
                    loading={onDeleteLoading[patient.id] || false}
                  >
                    Delete
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
