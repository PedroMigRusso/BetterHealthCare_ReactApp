import { PatientAction } from '../../types/api'
import { Button } from '../common/Button'
import { Alert } from '../common/Alert'

interface PatientActionsListProps {
  actions: PatientAction[]
  loading: boolean
  error: string | null
  onEdit: (action: PatientAction) => void
  onDelete: (id: number) => void
  onViewFiles: (action: PatientAction) => void
}

export function PatientActionsList({
  actions,
  loading,
  error,
  onEdit,
  onDelete,
  onViewFiles,
}: PatientActionsListProps) {
  if (loading) {
    return (
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(96, 165, 250, 0.3)',
          borderRadius: '16px',
          padding: '32px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)'
        }}
      >
        <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>
          Loading patient actions...
        </p>
      </div>
    )
  }

  if (error) {
    return <Alert type="error" message={error} />
  }

  if (actions.length === 0) {
    return <Alert type="info" message="No patient actions found. Create one to get started!" />
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              borderBottom: '2px solid rgba(96, 165, 250, 0.4)',
            }}
          >
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'left',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Patient
            </th>
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'left',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Procedure
            </th>
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'left',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Description
            </th>
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'left',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Date
            </th>
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'left',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Files
            </th>
            <th
              style={{
                padding: '18px 32px',
                textAlign: 'center',
                fontSize: '13px',
                fontWeight: '700',
                color: 'rgba(191, 219, 254, 0.95)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
              }}
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {actions.map((action) => (
            <tr
              key={action.id}
              style={{
                borderBottom: '1px solid rgba(96, 165, 250, 0.15)',
                transition: 'all 0.2s ease',
                backgroundColor: 'transparent'
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                  'rgba(59, 130, 246, 0.2)'
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
                  'transparent'
              }}
            >
              <td
                style={{
                  padding: '18px 32px',
                  fontSize: '15px',
                  color: 'rgba(255, 255, 255, 0.9)',
                  fontWeight: '500',
                }}
              >
                {action.patientName}
              </td>
              <td
                style={{
                  padding: '18px 32px',
                  fontSize: '15px',
                  color: 'rgba(255, 255, 255, 0.9)',
                }}
              >
                <span
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.3)',
                    border: '1px solid rgba(59, 130, 246, 0.5)',
                    color: 'rgba(191, 219, 254, 1)',
                    padding: '6px 10px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '600',
                    display: 'inline-block',
                  }}
                >
                  {action.procedureName || action.actionType}
                </span>
              </td>
              <td
                style={{
                  padding: '18px 32px',
                  fontSize: '15px',
                  color: 'rgba(255, 255, 255, 0.85)',
                  maxWidth: '250px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {action.description}
              </td>
              <td
                style={{
                  padding: '18px 32px',
                  fontSize: '15px',
                  color: 'rgba(255, 255, 255, 0.85)',
                  whiteSpace: 'nowrap',
                }}
              >
                {(action.dateOfProcedure || action.actionDate)
                  ? new Date(
                      action.dateOfProcedure || action.actionDate || ''
                    ).toLocaleDateString()
                  : '-'}
              </td>
              <td
                style={{
                  padding: '18px 32px',
                  fontSize: '15px',
                  color: 'rgba(255, 255, 255, 0.85)',
                }}
              >
                <button
                  onClick={() => onViewFiles(action)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'rgba(147, 197, 253, 1)',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    fontSize: '15px',
                    fontWeight: '500',
                    transition: 'color 200ms',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      'rgba(219, 234, 254, 1)'
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color =
                      'rgba(147, 197, 253, 1)'
                  }}
                >
                  View ({action.medicalFiles?.length || 0})
                </button>
              </td>
              <td
                style={{
                  padding: '18px 32px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '8px',
                  }}
                >
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(action)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      if (
                        confirm(
                          'Are you sure you want to delete this action?'
                        )
                      ) {
                        onDelete(action.id)
                      }
                    }}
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
