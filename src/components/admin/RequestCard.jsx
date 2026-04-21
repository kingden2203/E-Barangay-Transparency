const STATUS_STYLE = {
  pending:    { bg: '#fef9c3', color: '#a16207', label: 'Pending' },
  processing: { bg: '#dbeafe', color: '#1e40af', label: 'Processing' },
  approved:   { bg: '#dcfce7', color: '#166534', label: 'Approved' },
  resolved:   { bg: '#dcfce7', color: '#166534', label: 'Resolved' },
  rejected:   { bg: '#fee2e2', color: '#991b1b', label: 'Rejected' },
  open:       { bg: '#fef3c7', color: '#92400e', label: 'Open' },
}

export default function RequestCard({ type, name, detail, status, time, avatar }) {
  const s = STATUS_STYLE[status] ?? STATUS_STYLE.pending
  const initials = name?.split(' ').slice(0, 2).map(n => n[0]).join('') ?? 'R'

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      borderRadius: '10px',
      background: '#fff',
      border: '1px solid #e5eaf3',
      transition: 'box-shadow 0.15s',
    }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 2px 8px rgba(30,58,138,0.08)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
    >
      {/* Avatar */}
      <div style={{
        width: '36px', height: '36px',
        background: avatar ? 'transparent' : '#dbeafe',
        borderRadius: '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
        fontSize: '13px', fontWeight: 700, color: '#1e3a8a',
      }}>
        {avatar ? <img src={avatar} alt={name} style={{ width: '100%', height: '100%', borderRadius: '8px', objectFit: 'cover' }} /> : initials}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</span>
          <span style={{ fontSize: '11px', color: '#9ca3af', whiteSpace: 'nowrap' }}>{time}</span>
        </div>
        <p style={{ fontSize: '12px', color: '#6b7280', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <span style={{ color: '#1e3a8a', fontWeight: 500 }}>{type}</span> · {detail}
        </p>
      </div>

      {/* Status badge */}
      <span style={{
        fontSize: '11px', fontWeight: 600,
        padding: '3px 10px',
        borderRadius: '20px',
        background: s.bg,
        color: s.color,
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>
        {s.label}
      </span>
    </div>
  )
}