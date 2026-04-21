export default function LedgerBar({ stats }) {
  const items = stats ?? [
    { label: 'Total Projects',     value: 24,  color: '#1e3a8a' },
    { label: 'Active Officials',   value: 8,   color: '#1e3a8a' },
    { label: 'Pending Requests',   value: 12,  color: '#f59e0b' },
    { label: 'Open Complaints',    value: 5,   color: '#ef4444' },
  ]

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5eaf3',
      borderRadius: '12px',
      padding: '16px 28px',
      display: 'flex',
      alignItems: 'center',
      gap: '0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      flexWrap: 'wrap',
    }}>
      {/* Title matching landing page */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        paddingRight: '28px',
        borderRight: '1px solid #e5eaf3',
        marginRight: '28px',
        flexShrink: 0,
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 2 7 12 12 22 7 12 2"/>
          <polyline points="2 17 12 22 22 17"/>
          <polyline points="2 12 12 17 22 12"/>
        </svg>
        <span style={{ fontSize: '14px', fontWeight: 700, color: '#111827', whiteSpace: 'nowrap' }}>
          Blockchain Ledger
        </span>
      </div>

      {/* Stats */}
      {items.map((item, i) => (
        <div key={i} style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '20px', fontWeight: 800, color: item.color, lineHeight: 1 }}>{item.value}</div>
            <div style={{ fontSize: '11px', color: '#6b7280', marginTop: '2px', whiteSpace: 'nowrap' }}>{item.label}</div>
          </div>
          {i < items.length - 1 && (
            <div style={{ width: '1px', height: '32px', background: '#e5eaf3', margin: '0 8px' }} />
          )}
        </div>
      ))}
    </div>
  )
}