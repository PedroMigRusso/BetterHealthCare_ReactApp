import { Procedure } from '../../types/api'
import { Button } from '../common'

interface ProcedureListProps {
  procedures: Procedure[]
  loading: boolean
  error: string | null
  onEdit: (procedure: Procedure) => void
  onDelete: (procedureId: number) => void
  onDeleteLoading?: Record<number, boolean>
}

export function ProcedureList({
  procedures,
  loading,
  error,
  onEdit,
  onDelete,
  onDeleteLoading = {},
}: ProcedureListProps) {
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
        <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '16px' }}>Loading procedures...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div 
        style={{
          backgroundColor: 'rgba(239, 68, 68, 0.2)',
          backdropFilter: 'blur(20px)',
          borderLeft: '4px solid rgb(248, 113, 113)',
          borderRadius: '12px',
          padding: '20px',
        }}
      >
        <p style={{ color: 'rgba(254, 202, 202, 1)', fontSize: '15px' }}>Error loading procedures: {error}</p>
      </div>
    )
  }

  if (procedures.length === 0) {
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
        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '18px', fontWeight: '600' }}>No procedures found</p>
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '14px', marginTop: '8px' }}>Create your first procedure to get started</p>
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
            <th style={{ padding: '18px 32px', textAlign: 'left', fontSize: '13px', fontWeight: '700', color: 'rgba(191, 219, 254, 0.95)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Procedure Name</th>
            <th style={{ padding: '18px 32px', textAlign: 'left', fontSize: '13px', fontWeight: '700', color: 'rgba(191, 219, 254, 0.95)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Type</th>
            <th style={{ padding: '18px 32px', textAlign: 'center', fontSize: '13px', fontWeight: '700', color: 'rgba(191, 219, 254, 0.95)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {procedures.map((procedure) => (
            <tr 
              key={procedure.id} 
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
              <td style={{ padding: '18px 32px', color: 'rgba(255, 255, 255, 0.9)', fontSize: '15px', fontWeight: '500' }}>{procedure.name}</td>
              <td style={{ padding: '18px 32px' }}>
                <span 
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.3)',
                    border: '1px solid rgba(59, 130, 246, 0.5)',
                    color: 'rgba(191, 219, 254, 1)',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '13px',
                    fontWeight: '600',
                    display: 'inline-block'
                  }}
                >
                  {procedure.type}
                </span>
              </td>
              <td style={{ padding: '18px 32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onEdit(procedure)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => onDelete(procedure.id)}
                    loading={onDeleteLoading[procedure.id] || false}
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
