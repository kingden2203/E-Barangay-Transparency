import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, ConfirmModal, Field, Input, Textarea, Select, Btn, IconBtn, StatusBadge, ProgressBar, C } from './AdminUI'

const SEED = [
  { id: 1, title: 'Road Concreting — Purok 3 to 5', location: 'Purok 3–5', status: 'ongoing',   budget: 2500000, spent: 1200000, start: '2024-08-01', end: '2024-12-15', contractor: 'ABC Construction', description: 'Full concreting of main road covering 450 linear meters.' },
  { id: 2, title: 'Covered Basketball Court Renovation', location: 'Barangay Center', status: 'planned',   budget: 1800000, spent: 0,       start: '2025-01-10', end: '2025-04-30', contractor: 'XYZ Builders',    description: 'Renovation including new flooring, bleachers, and lighting.' },
  { id: 3, title: 'Solar-Powered Street Lighting',       location: 'Main Road',       status: 'completed', budget: 960000,  spent: 955000,  start: '2024-03-01', end: '2024-06-30', contractor: 'SolarTech PH',    description: 'Installation of 60 solar LED street lights.' },
  { id: 4, title: 'Barangay Health Center Expansion',    location: 'Purok 1',         status: 'ongoing',   budget: 3200000, spent: 800000,  start: '2024-09-01', end: '2025-03-31', contractor: 'HealthBuild Inc.', description: 'Adding dental clinic and additional consultation rooms.' },
  { id: 5, title: 'Drainage Improvement Phase 2',        location: 'Purok 6–8',       status: 'planned',   budget: 1100000, spent: 0,       start: '2025-02-01', end: '2025-07-31', contractor: 'DrainPro Corp',    description: 'Improving drainage canals to prevent flooding.' },
  { id: 6, title: 'Livelihood Training Center',          location: 'Purok 2',         status: 'planned',   budget: 850000,  spent: 0,       start: '2025-03-01', end: '2025-09-30', contractor: 'TBD',              description: 'Multi-purpose hall for livelihood and skills training.' },
]

const STATUSES = ['all', 'ongoing', 'completed', 'planned', 'cancelled']

const EMPTY = { title: '', location: '', status: 'planned', budget: '', spent: '', start: '', end: '', contractor: '', description: '' }

function fmt(n) { return n > 0 ? `₱${Number(n).toLocaleString('en-PH')}` : '₱0' }

export default function Projects() {
  const [data, setData]         = useState(SEED)
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('all')
  const [page, setPage]         = useState(1)
  const [modal, setModal]       = useState(false)
  const [editRow, setEditRow]   = useState(null)
  const [delRow, setDelRow]     = useState(null)
  const [form, setForm]         = useState(EMPTY)
  const PAGE = 5

  const filtered = data.filter(r =>
    (filter === 'all' || r.status === filter) &&
    (r.title.toLowerCase().includes(search.toLowerCase()) || r.location.toLowerCase().includes(search.toLowerCase()))
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const openAdd  = () => { setForm(EMPTY); setEditRow(null); setModal(true) }
  const openEdit = (row) => { setForm({ ...row, budget: String(row.budget), spent: String(row.spent) }); setEditRow(row); setModal(true) }
  const save = () => {
    const rec = { ...form, id: editRow ? editRow.id : Date.now(), budget: Number(form.budget) || 0, spent: Number(form.spent) || 0 }
    setData(d => editRow ? d.map(r => r.id === editRow.id ? rec : r) : [...d, rec])
    setModal(false)
  }
  const del = () => { setData(d => d.filter(r => r.id !== delRow.id)); setDelRow(null) }
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const stats = [
    { label: 'Total', value: data.length, color: C.blue },
    { label: 'Ongoing', value: data.filter(r => r.status === 'ongoing').length, color: C.blue },
    { label: 'Completed', value: data.filter(r => r.status === 'completed').length, color: C.green },
    { label: 'Planned', value: data.filter(r => r.status === 'planned').length, color: '#d97706' },
    { label: 'Total Budget', value: `₱${(data.reduce((a, r) => a + r.budget, 0) / 1e6).toFixed(1)}M`, color: C.blue },
  ]

  const cols = [
    { label: 'Project', render: r => (
      <div>
        <div style={{ fontWeight: 600, color: C.text }}>{r.title}</div>
        <div style={{ fontSize: '11.5px', color: C.textSub }}>{r.location}</div>
      </div>
    )},
    { label: 'Status',   render: r => <StatusBadge status={r.status} /> },
    { label: 'Budget',   render: r => (
      <div>
        <div style={{ fontWeight: 600 }}>{fmt(r.budget)}</div>
        <div style={{ fontSize: '11px', color: C.textSub }}>{fmt(r.spent)} spent</div>
      </div>
    )},
    { label: 'Progress', render: r => <div style={{ minWidth: '120px' }}><ProgressBar value={r.spent} max={r.budget} /></div> },
    { label: 'Timeline', render: r => <div style={{ fontSize: '12px' }}>{r.start}<br/><span style={{ color: C.textSub }}>→ {r.end}</span></div> },
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title="Edit" onClick={() => openEdit(r)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>} />
        <IconBtn title="Delete" onClick={() => setDelRow(r)} hoverColor="#dc2626" hoverBg="#fee2e2" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Projects" subtitle="Manage all barangay infrastructure and community projects"
        action={<Btn onClick={openAdd}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add Project</Btn>} />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search projects…">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {STATUSES.map(s => <FilterPill key={s} label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)} active={filter === s} onClick={() => { setFilter(s); setPage(1) }} />)}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No projects found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={modal} onClose={() => setModal(false)} title={editRow ? 'Edit Project' : 'Add Project'} width="560px"
        footer={<><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={save}>Save Project</Btn></>}>
        <Field label="Project Title" required><Input value={form.title} onChange={f('title')} placeholder="e.g. Road Concreting — Purok 3" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Location"><Input value={form.location} onChange={f('location')} placeholder="e.g. Purok 3–5" /></Field>
          <Field label="Status"><Select value={form.status} onChange={f('status')}><option value="planned">Planned</option><option value="ongoing">Ongoing</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></Select></Field>
          <Field label="Total Budget (₱)"><Input value={form.budget} onChange={f('budget')} type="number" placeholder="0" /></Field>
          <Field label="Amount Spent (₱)"><Input value={form.spent} onChange={f('spent')} type="number" placeholder="0" /></Field>
          <Field label="Start Date"><Input value={form.start} onChange={f('start')} type="date" /></Field>
          <Field label="End Date"><Input value={form.end} onChange={f('end')} type="date" /></Field>
        </div>
        <Field label="Contractor"><Input value={form.contractor} onChange={f('contractor')} placeholder="Contractor / Implementor" /></Field>
        <Field label="Description"><Textarea value={form.description} onChange={f('description')} placeholder="Project description…" /></Field>
      </Modal>

      <ConfirmModal open={!!delRow} onClose={() => setDelRow(null)} onConfirm={del} message={`Delete "${delRow?.title}"? All associated data will be permanently removed.`} />
    </div>
  )
}