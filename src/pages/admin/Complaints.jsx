import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, Field, Textarea, Btn, IconBtn, StatusBadge, C } from './AdminUI'

const SEED = [
  { id: 1,  resident: 'Pedro Reyes',     category: 'Noise Complaint',      subject: 'Loud music from neighbor', description: 'Neighbor plays loud music past midnight every weekend. Already asked them to stop but no response.', status: 'open',       filed: '2024-12-14', response: '' },
  { id: 2,  resident: 'Linda Cruz',      category: 'Garbage',              subject: 'Uncollected trash on Purok 4', description: 'Garbage has not been collected for two weeks in our area. The smell is very bad.', status: 'resolved',   filed: '2024-12-10', response: 'We have coordinated with the sanitation team. Collection was done on Dec 13.' },
  { id: 3,  resident: 'Mario Torres',    category: 'Illegal Structure',    subject: 'Unauthorized construction', description: 'Neighbor built a fence that encroaches on the barangay road.', status: 'processing', filed: '2024-12-12', response: '' },
  { id: 4,  resident: 'Nena Bautista',   category: 'Flooding',             subject: 'Clogged drainage Purok 6', description: 'Drainage near our house is clogged causing flooding during rain.', status: 'open',       filed: '2024-12-11', response: '' },
  { id: 5,  resident: 'Ricky Gonzales',  category: 'Peace & Order',        subject: 'Suspicious activity at night', description: 'Unknown individuals loitering near the playground past midnight.', status: 'resolved',   filed: '2024-12-08', response: 'Reported to barangay tanod. Area is now being monitored.' },
  { id: 6,  resident: 'Tessie Morales',  category: 'Lighting',             subject: 'Broken street light', description: 'Street light at the corner of Purok 3 has been broken for a month.', status: 'processing', filed: '2024-12-06', response: 'Coordinating with meralco for replacement.' },
  { id: 7,  resident: 'Bobby Lim',       category: 'Noise Complaint',      subject: 'Karaoke disturbance', description: 'House in front sings karaoke until 3AM on weekdays.', status: 'open',       filed: '2024-12-05', response: '' },
]

const STATUSES = ['all', 'open', 'processing', 'resolved', 'rejected']
const CATEGORIES = ['all', 'Noise Complaint', 'Garbage', 'Flooding', 'Illegal Structure', 'Lighting', 'Peace & Order', 'Other']

export default function Complaints() {
  const [data, setData]     = useState(SEED)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [catFilter, setCat] = useState('all')
  const [page, setPage]     = useState(1)
  const [detail, setDetail] = useState(null)
  const [response, setResponse] = useState('')
  const PAGE = 5

  const filtered = data.filter(r =>
    (filter === 'all' || r.status === filter) &&
    (catFilter === 'all' || r.category === catFilter) &&
    (r.resident.toLowerCase().includes(search.toLowerCase()) || r.subject.toLowerCase().includes(search.toLowerCase()))
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const updateStatus = (id, status, resp = '') => {
    setData(d => d.map(r => r.id === id ? { ...r, status, response: resp || r.response } : r))
    setDetail(p => p && p.id === id ? { ...p, status, response: resp || p.response } : p)
  }

  const stats = [
    { label: 'Total', value: data.length, color: C.blue },
    { label: 'Open', value: data.filter(r => r.status === 'open').length, color: '#dc2626' },
    { label: 'Processing', value: data.filter(r => r.status === 'processing').length, color: '#d97706' },
    { label: 'Resolved', value: data.filter(r => r.status === 'resolved').length, color: C.green },
  ]

  const priorityDot = (status) => ({
    open: '#ef4444', processing: '#f59e0b', resolved: '#22c55e', rejected: '#9ca3af',
  }[status] ?? '#9ca3af')

  const cols = [
    { label: 'Ref #', render: r => <span style={{ fontFamily: 'monospace', fontSize: '12px', color: C.textSub }}>#{String(r.id).padStart(5, '0')}</span> },
    { label: 'Subject', render: r => (
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: priorityDot(r.status), display: 'inline-block', flexShrink: 0 }} />
          <span style={{ fontWeight: 600 }}>{r.subject}</span>
        </div>
        <div style={{ fontSize: '11.5px', color: C.textSub, marginLeft: '13px' }}>{r.resident}</div>
      </div>
    )},
    { label: 'Category', render: r => (
      <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', background: '#f3f4f6', color: C.text }}>
        {r.category}
      </span>
    )},
    { label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { label: 'Filed', render: r => <span style={{ fontSize: '12px', color: C.textSub }}>{r.filed}</span> },
    { label: 'Response', render: r => (
      r.response
        ? <span style={{ fontSize: '11px', color: C.green, fontWeight: 600 }}>✓ Responded</span>
        : <span style={{ fontSize: '11px', color: '#9ca3af' }}>—</span>
    )},
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title="View & Respond" onClick={() => { setDetail(r); setResponse('') }} hoverColor={C.blue} hoverBg={C.blueLt}
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Complaints" subtitle="Manage and respond to resident complaints" />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search complaints…">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {STATUSES.map(s => <FilterPill key={s} label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)} active={filter === s} onClick={() => { setFilter(s); setPage(1) }} />)}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No complaints found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={!!detail} onClose={() => { setDetail(null); setResponse('') }} title={`Complaint #${String(detail?.id ?? '').padStart(5, '0')}`} width="520px"
        footer={
          <div style={{ display: 'flex', gap: '8px', width: '100%', justifyContent: 'flex-end' }}>
            {detail?.status === 'open' && <Btn variant="outline" onClick={() => updateStatus(detail.id, 'processing')}>Mark Processing</Btn>}
            {(detail?.status === 'open' || detail?.status === 'processing') && (
              <Btn onClick={() => { updateStatus(detail.id, 'resolved', response); setDetail(null) }}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                Mark Resolved
              </Btn>
            )}
            {(detail?.status === 'resolved' || detail?.status === 'rejected') && (
              <Btn variant="ghost" onClick={() => setDetail(null)}>Close</Btn>
            )}
          </div>
        }>
        {detail && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
              {[{ label: 'Resident', value: detail.resident }, { label: 'Category', value: detail.category }, { label: 'Filed', value: detail.filed }, { label: 'Status', value: <StatusBadge status={detail.status} /> }]
                .map(({ label, value }) => (
                  <div key={label} style={{ background: C.grayLt, borderRadius: '8px', padding: '10px 12px' }}>
                    <div style={{ fontSize: '10.5px', color: C.textSub, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{label}</div>
                    <div style={{ fontSize: '13px', fontWeight: 500, color: C.text }}>{value}</div>
                  </div>
                ))}
            </div>
            <div style={{ background: C.grayLt, borderRadius: '10px', padding: '14px 16px', marginBottom: '14px' }}>
              <p style={{ fontSize: '11px', fontWeight: 700, color: C.textSub, textTransform: 'uppercase', marginBottom: '6px' }}>Subject</p>
              <p style={{ fontSize: '14px', fontWeight: 600, color: C.text, margin: '0 0 8px' }}>{detail.subject}</p>
              <p style={{ fontSize: '13px', color: '#374151', lineHeight: 1.6, margin: 0 }}>{detail.description}</p>
            </div>
            {detail.response && (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '12px 14px', marginBottom: '14px' }}>
                <p style={{ fontSize: '11px', fontWeight: 700, color: '#166534', textTransform: 'uppercase', marginBottom: '4px' }}>Previous Response</p>
                <p style={{ fontSize: '13px', color: '#166534', margin: 0 }}>{detail.response}</p>
              </div>
            )}
            {(detail.status === 'open' || detail.status === 'processing') && (
              <Field label="Official Response">
                <Textarea value={response} onChange={e => setResponse(e.target.value)} placeholder="Write your official response to this complaint…" rows={4} />
              </Field>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}