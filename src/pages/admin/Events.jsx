import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, ConfirmModal, Field, Input, Textarea, Select, Btn, IconBtn, StatusBadge, C } from './AdminUI'

const SEED = [
  { id: 1, title: 'Barangay Assembly — Q4', type: 'event',        status: 'upcoming', date: '2024-12-15', time: '8:00 AM',  venue: 'Barangay Hall',   pinned: true,  description: 'Quarterly assembly open to all residents.' },
  { id: 2, title: 'Free Medical & Dental Mission', type: 'event', status: 'upcoming', date: '2024-12-20', time: '7:00 AM',  venue: 'Covered Court',   pinned: false, description: 'Free medical and dental services for all residents.' },
  { id: 3, title: 'Senior Citizens Christmas Party', type: 'event', status: 'upcoming', date: '2024-12-22', time: '10:00 AM', venue: 'Barangay Hall',   pinned: false, description: 'Annual Christmas celebration for senior citizens.' },
  { id: 4, title: 'Water Service Interruption Notice', type: 'announcement', status: 'active', date: '2024-12-12', time: null, venue: null, pinned: true, description: 'Water service interrupted Dec 12, 8AM–5PM for maintenance.' },
  { id: 5, title: 'Feeding Program — Purok 3', type: 'event',     status: 'completed', date: '2024-11-28', time: '8:00 AM',  venue: 'Purok 3 Hall',    pinned: false, description: 'Monthly feeding program for malnourished children.' },
  { id: 6, title: 'Barangay Fiesta 2025',     type: 'event',      status: 'upcoming', date: '2025-01-15', time: '9:00 AM',  venue: 'Barangay Plaza',  pinned: false, description: 'Annual barangay fiesta celebration.' },
]

const EMPTY = { title: '', type: 'event', status: 'upcoming', date: '', time: '', venue: '', pinned: false, description: '' }

export default function Events() {
  const [data, setData]       = useState(SEED)
  const [search, setSearch]   = useState('')
  const [filter, setFilter]   = useState('all')
  const [page, setPage]       = useState(1)
  const [modal, setModal]     = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [delRow, setDelRow]   = useState(null)
  const [form, setForm]       = useState(EMPTY)
  const PAGE = 5

  const filtered = data.filter(r =>
    (filter === 'all' || r.type === filter || r.status === filter) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const openAdd  = () => { setForm(EMPTY); setEditRow(null); setModal(true) }
  const openEdit = (row) => { setForm({ ...row }); setEditRow(row); setModal(true) }
  const save = () => {
    const rec = { ...form, id: editRow ? editRow.id : Date.now() }
    setData(d => editRow ? d.map(r => r.id === editRow.id ? rec : r) : [...d, rec])
    setModal(false)
  }
  const del = () => { setData(d => d.filter(r => r.id !== delRow.id)); setDelRow(null) }
  const togglePin = (id) => setData(d => d.map(r => r.id === id ? { ...r, pinned: !r.pinned } : r))
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const stats = [
    { label: 'Total', value: data.length, color: C.blue },
    { label: 'Upcoming', value: data.filter(r => r.status === 'upcoming').length, color: C.blue },
    { label: 'Events', value: data.filter(r => r.type === 'event').length, color: '#d97706' },
    { label: 'Announcements', value: data.filter(r => r.type === 'announcement').length, color: C.green },
    { label: 'Pinned', value: data.filter(r => r.pinned).length, color: '#7c3aed' },
  ]

  const cols = [
    { label: 'Title', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {r.pinned && <span style={{ fontSize: '10px', background: '#ede9fe', color: '#6d28d9', padding: '1px 6px', borderRadius: '10px', fontWeight: 700 }}>Pinned</span>}
        <div>
          <div style={{ fontWeight: 600 }}>{r.title}</div>
          <div style={{ fontSize: '11.5px', color: C.textSub }}>{r.venue ?? 'No venue'}</div>
        </div>
      </div>
    )},
    { label: 'Type', render: r => (
      <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px',
        background: r.type === 'event' ? '#dbeafe' : '#fef9c3',
        color: r.type === 'event' ? '#1e40af' : '#a16207' }}>
        {r.type === 'event' ? 'Event' : 'Announcement'}
      </span>
    )},
    { label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { label: 'Date & Time', render: r => (
      <div style={{ fontSize: '12.5px' }}>{r.date}{r.time && <><br/><span style={{ color: C.textSub }}>{r.time}</span></>}</div>
    )},
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title={r.pinned ? 'Unpin' : 'Pin'} onClick={() => togglePin(r.id)}
          hoverColor="#7c3aed" hoverBg="#ede9fe"
          icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17z"/></svg>} />
        <IconBtn title="Edit" onClick={() => openEdit(r)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>} />
        <IconBtn title="Delete" onClick={() => setDelRow(r)} hoverColor="#dc2626" hoverBg="#fee2e2" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Events & Announcements" subtitle="Manage community events and official announcements"
        action={<Btn onClick={openAdd}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add Event</Btn>} />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search events…">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {['all', 'event', 'announcement', 'upcoming', 'completed'].map(s => (
            <FilterPill key={s} label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)} active={filter === s} onClick={() => { setFilter(s); setPage(1) }} />
          ))}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No events found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={modal} onClose={() => setModal(false)} title={editRow ? 'Edit Event' : 'Add Event'} width="520px"
        footer={<><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={save}>Save Event</Btn></>}>
        <Field label="Title" required><Input value={form.title} onChange={f('title')} placeholder="Event title…" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Type"><Select value={form.type} onChange={f('type')}><option value="event">Event</option><option value="announcement">Announcement</option></Select></Field>
          <Field label="Status"><Select value={form.status} onChange={f('status')}><option value="upcoming">Upcoming</option><option value="active">Active</option><option value="completed">Completed</option><option value="cancelled">Cancelled</option></Select></Field>
          <Field label="Date"><Input value={form.date} onChange={f('date')} type="date" /></Field>
          <Field label="Time"><Input value={form.time} onChange={f('time')} type="time" /></Field>
        </div>
        <Field label="Venue"><Input value={form.venue} onChange={f('venue')} placeholder="e.g. Barangay Hall" /></Field>
        <Field label="Description"><Textarea value={form.description} onChange={f('description')} placeholder="Event description…" /></Field>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer', marginTop: '4px' }}>
          <input type="checkbox" checked={form.pinned} onChange={e => setForm(p => ({ ...p, pinned: e.target.checked }))} />
          Pin this event to top
        </label>
      </Modal>

      <ConfirmModal open={!!delRow} onClose={() => setDelRow(null)} onConfirm={del} message={`Delete "${delRow?.title}"?`} />
    </div>
  )
}