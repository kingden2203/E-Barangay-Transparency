import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, Field, Textarea, Select, Btn, IconBtn, StatusBadge, C } from './AdminUI'

const SEED = [
  { id: 1,  resident: 'Juan Dela Cruz',   doc: 'Barangay Clearance',          purpose: 'Employment',           status: 'pending',    filed: '2024-12-14', notes: '' },
  { id: 2,  resident: 'Maria Santos',     doc: 'Certificate of Indigency',    purpose: 'Scholarship application', status: 'processing', filed: '2024-12-13', notes: '' },
  { id: 3,  resident: 'Ana Rodriguez',    doc: 'Business Permit',             purpose: 'Sari-sari store renewal', status: 'approved',   filed: '2024-12-12', notes: 'Ready for pickup.' },
  { id: 4,  resident: 'Carlos Mendoza',   doc: 'Certificate of Residency',    purpose: 'Bank account opening',    status: 'pending',    filed: '2024-12-12', notes: '' },
  { id: 5,  resident: 'Rosa Villanueva',  doc: 'Certificate of Good Moral',   purpose: 'Job application',         status: 'approved',   filed: '2024-12-11', notes: 'Ready for pickup.' },
  { id: 6,  resident: 'Rodrigo Aquino',   doc: 'Barangay Clearance',          purpose: 'Police clearance',        status: 'rejected',   filed: '2024-12-10', notes: 'Insufficient documents.' },
  { id: 7,  resident: 'Lilia Reyes',      doc: 'Certificate of Indigency',    purpose: 'Medical assistance',      status: 'processing', filed: '2024-12-10', notes: '' },
  { id: 8,  resident: 'Fernando Cruz',    doc: 'Business Permit',             purpose: 'Barbershop',              status: 'pending',    filed: '2024-12-09', notes: '' },
  { id: 9,  resident: 'Gloria Gomez',     doc: 'Certificate of Residency',    purpose: 'Senior citizen benefit',  status: 'approved',   filed: '2024-12-08', notes: '' },
  { id: 10, resident: 'Alfredo Santos',   doc: 'Barangay Clearance',          purpose: 'Loan application',        status: 'pending',    filed: '2024-12-08', notes: '' },
]

const STATUSES = ['all', 'pending', 'processing', 'approved', 'rejected']
const DOC_TYPES = ['Barangay Clearance','Certificate of Residency','Certificate of Indigency','Business Permit','Certificate of Good Moral Character','Other']

export default function DocRequests() {
  const [data, setData]     = useState(SEED)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [page, setPage]     = useState(1)
  const [detail, setDetail] = useState(null)
  const PAGE = 6

  const filtered = data.filter(r =>
    (filter === 'all' || r.status === filter) &&
    (r.resident.toLowerCase().includes(search.toLowerCase()) || r.doc.toLowerCase().includes(search.toLowerCase()))
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const updateStatus = (id, status, notes = '') => {
    setData(d => d.map(r => r.id === id ? { ...r, status, notes: notes || r.notes } : r))
    setDetail(prev => prev && prev.id === id ? { ...prev, status, notes: notes || prev.notes } : prev)
  }

  const stats = [
    { label: 'Total', value: data.length, color: C.blue },
    { label: 'Pending', value: data.filter(r => r.status === 'pending').length, color: '#d97706' },
    { label: 'Processing', value: data.filter(r => r.status === 'processing').length, color: C.blue },
    { label: 'Approved', value: data.filter(r => r.status === 'approved').length, color: C.green },
    { label: 'Rejected', value: data.filter(r => r.status === 'rejected').length, color: '#dc2626' },
  ]

  const cols = [
    { label: 'Ref #', render: r => <span style={{ fontFamily: 'monospace', fontSize: '12px', color: C.textSub }}>#{String(r.id).padStart(5, '0')}</span> },
    { label: 'Resident', render: r => <span style={{ fontWeight: 600 }}>{r.resident}</span> },
    { label: 'Document', key: 'doc' },
    { label: 'Purpose', render: r => <span style={{ color: C.textSub, fontSize: '12.5px' }}>{r.purpose}</span> },
    { label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { label: 'Filed', render: r => <span style={{ fontSize: '12px', color: C.textSub }}>{r.filed}</span> },
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title="View & Process" onClick={() => setDetail(r)} hoverColor={C.blue} hoverBg={C.blueLt}
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>} />
        {r.status === 'pending' && (
          <IconBtn title="Mark Processing" onClick={() => updateStatus(r.id, 'processing')} hoverColor={C.blue} hoverBg={C.blueLt}
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>} />
        )}
        {(r.status === 'pending' || r.status === 'processing') && (
          <IconBtn title="Approve" onClick={() => updateStatus(r.id, 'approved', 'Ready for pickup.')} hoverColor={C.green} hoverBg={C.greenLt}
            icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>} />
        )}
      </div>
    )},
  ]

  const [adminNote, setAdminNote] = useState('')

  return (
    <div>
      <PageHeader title="Document Requests" subtitle="Process and manage resident document requests" />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search requests…">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {STATUSES.map(s => <FilterPill key={s} label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)} active={filter === s} onClick={() => { setFilter(s); setPage(1) }} />)}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No requests found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      {/* Detail modal */}
      <Modal open={!!detail} onClose={() => { setDetail(null); setAdminNote('') }} title={`Request #${String(detail?.id ?? '').padStart(5, '0')}`} width="480px"
        footer={
          <div style={{ display: 'flex', gap: '8px', width: '100%', justifyContent: 'flex-end' }}>
            {detail?.status !== 'approved' && detail?.status !== 'rejected' && (
              <>
                <Btn variant="ghost" onClick={() => { updateStatus(detail.id, 'rejected', adminNote || 'Insufficient documents.'); setDetail(null); setAdminNote('') }}>Reject</Btn>
                <Btn onClick={() => { updateStatus(detail.id, 'approved', adminNote || 'Ready for pickup.'); setDetail(null); setAdminNote('') }}>Approve</Btn>
              </>
            )}
            {(detail?.status === 'approved' || detail?.status === 'rejected') && (
              <Btn variant="ghost" onClick={() => setDetail(null)}>Close</Btn>
            )}
          </div>
        }>
        {detail && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
              {[
                { label: 'Resident', value: detail.resident },
                { label: 'Document', value: detail.doc },
                { label: 'Purpose', value: detail.purpose },
                { label: 'Filed On', value: detail.filed },
                { label: 'Status', value: <StatusBadge status={detail.status} /> },
                { label: 'Ref #', value: `#${String(detail.id).padStart(5, '0')}` },
              ].map(({ label, value }) => (
                <div key={label} style={{ background: C.grayLt, borderRadius: '8px', padding: '10px 12px' }}>
                  <div style={{ fontSize: '10.5px', color: C.textSub, fontWeight: 600, textTransform: 'uppercase', marginBottom: '4px' }}>{label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 500, color: C.text }}>{value}</div>
                </div>
              ))}
            </div>
            {detail.notes && (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 12px', marginBottom: '14px' }}>
                <p style={{ fontSize: '12px', color: '#166534', margin: 0 }}><strong>Note:</strong> {detail.notes}</p>
              </div>
            )}
            {detail.status !== 'approved' && detail.status !== 'rejected' && (
              <Field label="Admin Notes / Instructions">
                <Textarea value={adminNote} onChange={e => setAdminNote(e.target.value)} placeholder="e.g. Ready for pickup. Bring 1 valid ID." rows={3} />
              </Field>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}