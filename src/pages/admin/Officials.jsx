import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, Table, Pagination, Modal, ConfirmModal, Field, Input, Select, Btn, IconBtn, StatusBadge, C } from './AdminUI'

const SEED = [
  { id: 1, name: 'Ricardo M. Santos',  position: 'Barangay Captain',   committee: '—',                      term_start: '2023-01-01', term_end: '2025-12-31', email: 'rsantos@brgy.gov.ph',   phone: '09171234567', status: 'active',   order: 1 },
  { id: 2, name: 'Maria L. Reyes',     position: 'Barangay Kagawad',    committee: 'Committee on Health',     term_start: '2023-01-01', term_end: '2025-12-31', email: 'mreyes@brgy.gov.ph',    phone: '09181234568', status: 'active',   order: 2 },
  { id: 3, name: 'Jose P. Cruz',       position: 'Barangay Kagawad',    committee: 'Committee on Infrastructure', term_start: '2023-01-01', term_end: '2025-12-31', email: 'jcruz@brgy.gov.ph', phone: '09191234569', status: 'active',   order: 3 },
  { id: 4, name: 'Ana G. Dela Cruz',   position: 'Barangay Kagawad',    committee: 'Committee on Education',  term_start: '2023-01-01', term_end: '2025-12-31', email: 'adelacruz@brgy.gov.ph', phone: '09201234570', status: 'active',   order: 4 },
  { id: 5, name: 'Roberto T. Lim',     position: 'Barangay Kagawad',    committee: 'Committee on Peace & Order', term_start: '2023-01-01', term_end: '2025-12-31', email: 'rlim@brgy.gov.ph', phone: '09211234571', status: 'active',   order: 5 },
  { id: 6, name: 'Josefina B. Garcia', position: 'SK Chairperson',      committee: '—',                      term_start: '2023-06-01', term_end: '2026-05-31', email: 'jgarcia@brgy.gov.ph',   phone: '09221234572', status: 'active',   order: 6 },
  { id: 7, name: 'Carmen R. Flores',   position: 'Barangay Secretary',  committee: '—',                      term_start: '2023-01-01', term_end: '2025-12-31', email: 'cflores@brgy.gov.ph',   phone: '09231234573', status: 'active',   order: 7 },
  { id: 8, name: 'Eduardo C. Mendoza', position: 'Barangay Treasurer',  committee: '—',                      term_start: '2023-01-01', term_end: '2025-12-31', email: 'emendoza@brgy.gov.ph',  phone: '09241234574', status: 'active',   order: 8 },
]

const POSITIONS = ['Barangay Captain','Barangay Kagawad','SK Chairperson','Barangay Secretary','Barangay Treasurer','Lupon Member']
const EMPTY = { name: '', position: 'Barangay Kagawad', committee: '', term_start: '', term_end: '', email: '', phone: '', status: 'active', order: 99 }

function Avatar({ name }) {
  const initials = name?.split(' ').slice(0, 2).map(n => n[0]).join('') ?? '?'
  return (
    <div style={{ width: '34px', height: '34px', background: C.blue, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
      {initials}
    </div>
  )
}

export default function Officials() {
  const [data, setData]       = useState(SEED)
  const [search, setSearch]   = useState('')
  const [page, setPage]       = useState(1)
  const [modal, setModal]     = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [delRow, setDelRow]   = useState(null)
  const [form, setForm]       = useState(EMPTY)
  const PAGE = 6

  const filtered = data.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.position.toLowerCase().includes(search.toLowerCase()))
  const paged    = filtered.slice((page - 1) * PAGE, page * PAGE)

  const openAdd  = () => { setForm(EMPTY); setEditRow(null); setModal(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditRow(row); setModal(true) }
  const save = () => {
    const rec = { ...form, id: editRow ? editRow.id : Date.now() }
    setData(d => editRow ? d.map(r => r.id === editRow.id ? rec : r) : [...d, rec])
    setModal(false)
  }
  const del = () => { setData(d => d.filter(r => r.id !== delRow.id)); setDelRow(null) }
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const stats = [
    { label: 'Total Officials', value: data.length, color: C.blue },
    { label: 'Active', value: data.filter(r => r.status === 'active').length, color: C.green },
    { label: 'Kagawad', value: data.filter(r => r.position === 'Barangay Kagawad').length, color: C.blue },
    { label: 'Inactive', value: data.filter(r => r.status === 'inactive').length, color: '#dc2626' },
  ]

  const cols = [
    { label: 'Official', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Avatar name={r.name} />
        <div>
          <div style={{ fontWeight: 600 }}>{r.name}</div>
          <div style={{ fontSize: '11.5px', color: C.textSub }}>{r.committee !== '—' ? r.committee : ''}</div>
        </div>
      </div>
    )},
    { label: 'Position', key: 'position' },
    { label: 'Term', render: r => <div style={{ fontSize: '12px' }}>{r.term_start}<br/><span style={{ color: C.textSub }}>→ {r.term_end}</span></div> },
    { label: 'Contact', render: r => (
      <div style={{ fontSize: '12px' }}>
        <div>{r.email}</div>
        <div style={{ color: C.textSub }}>{r.phone}</div>
      </div>
    )},
    { label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title="Edit" onClick={() => openEdit(r)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>} />
        <IconBtn title="Delete" onClick={() => setDelRow(r)} hoverColor="#dc2626" hoverBg="#fee2e2" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Officials" subtitle="Manage barangay elected and appointed officials"
        action={<Btn onClick={openAdd}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add Official</Btn>} />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search officials…" />
      <Table columns={cols} data={paged} emptyMsg="No officials found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={modal} onClose={() => setModal(false)} title={editRow ? 'Edit Official' : 'Add Official'} width="520px"
        footer={<><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={save}>Save Official</Btn></>}>
        <Field label="Full Name" required><Input value={form.name} onChange={f('name')} placeholder="e.g. Juan Dela Cruz" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Position">
            <Select value={form.position} onChange={f('position')}>
              {POSITIONS.map(p => <option key={p} value={p}>{p}</option>)}
            </Select>
          </Field>
          <Field label="Status"><Select value={form.status} onChange={f('status')}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
          <Field label="Term Start"><Input value={form.term_start} onChange={f('term_start')} type="date" /></Field>
          <Field label="Term End"><Input value={form.term_end} onChange={f('term_end')} type="date" /></Field>
        </div>
        <Field label="Committee / Assignment"><Input value={form.committee} onChange={f('committee')} placeholder="e.g. Committee on Health" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Email"><Input value={form.email} onChange={f('email')} type="email" placeholder="official@brgy.gov.ph" /></Field>
          <Field label="Phone"><Input value={form.phone} onChange={f('phone')} placeholder="09XX-XXX-XXXX" /></Field>
        </div>
      </Modal>

      <ConfirmModal open={!!delRow} onClose={() => setDelRow(null)} onConfirm={del} message={`Remove "${delRow?.name}" from the officials list?`} />
    </div>
  )
}