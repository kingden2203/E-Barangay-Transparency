import { useState } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, ConfirmModal, Field, Input, Select, Btn, IconBtn, StatusBadge, C } from './AdminUI'

const SEED = [
  { id: 1,  name: 'Admin User',          username: 'admin',       email: 'admin@brgy.gov.ph',        role: 'admin',    status: 'active',   joined: '2023-01-01', last_login: '2024-12-14' },
  { id: 2,  name: 'Maria Staff',         username: 'mstaff',      email: 'mstaff@brgy.gov.ph',       role: 'staff',    status: 'active',   joined: '2023-03-15', last_login: '2024-12-13' },
  { id: 3,  name: 'Juan Dela Cruz',      username: 'juandc',      email: 'juan@gmail.com',            role: 'resident', status: 'active',   joined: '2024-01-10', last_login: '2024-12-12' },
  { id: 4,  name: 'Maria Santos',        username: 'msantos',     email: 'msantos@gmail.com',         role: 'resident', status: 'active',   joined: '2024-02-20', last_login: '2024-12-11' },
  { id: 5,  name: 'Ana Rodriguez',       username: 'anaro',       email: 'ana.ro@gmail.com',          role: 'resident', status: 'active',   joined: '2024-03-05', last_login: '2024-12-10' },
  { id: 6,  name: 'Pedro Reyes',         username: 'preyes',      email: 'pedro.r@gmail.com',         role: 'resident', status: 'active',   joined: '2024-04-12', last_login: '2024-12-09' },
  { id: 7,  name: 'Carlos Mendoza',      username: 'carlosm',     email: 'carlos.m@yahoo.com',        role: 'resident', status: 'inactive', joined: '2024-05-18', last_login: '2024-11-01' },
  { id: 8,  name: 'Rodrigo Aquino',      username: 'raqui',       email: 'rodrigo.a@gmail.com',       role: 'resident', status: 'active',   joined: '2024-06-22', last_login: '2024-12-08' },
  { id: 9,  name: 'Rosa Villanueva',     username: 'rosav',       email: 'rosa.v@gmail.com',          role: 'resident', status: 'active',   joined: '2024-07-30', last_login: '2024-12-07' },
  { id: 10, name: 'Tessie Morales',      username: 'tessiemo',    email: 'tessie.m@gmail.com',        role: 'resident', status: 'active',   joined: '2024-08-14', last_login: '2024-12-06' },
  { id: 11, name: 'Bobby Lim',           username: 'blim',        email: 'bobby.lim@gmail.com',       role: 'resident', status: 'inactive', joined: '2024-09-01', last_login: '2024-10-15' },
  { id: 12, name: 'Jenny Staff',         username: 'jstaff2',     email: 'jenny@brgy.gov.ph',         role: 'staff',    status: 'active',   joined: '2024-10-01', last_login: '2024-12-14' },
]

const EMPTY = { name: '', username: '', email: '', role: 'resident', status: 'active', password: '' }
const ROLES = ['all', 'admin', 'staff', 'resident']

function RoleBadge({ role }) {
  const map = { admin: { bg: '#ede9fe', color: '#5b21b6' }, staff: { bg: '#dbeafe', color: '#1e40af' }, resident: { bg: '#f0fdf4', color: '#166534' } }
  const s = map[role] ?? { bg: '#f3f4f6', color: '#6b7280' }
  return <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', background: s.bg, color: s.color, textTransform: 'capitalize' }}>{role}</span>
}

function Avatar({ name, role }) {
  const initials = name?.split(' ').slice(0, 2).map(n => n[0]).join('') ?? '?'
  const bg = role === 'admin' ? '#5b21b6' : role === 'staff' ? C.blue : '#1d9e75'
  return (
    <div style={{ width: '32px', height: '32px', background: bg, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>
      {initials}
    </div>
  )
}

export default function Users() {
  const [data, setData]       = useState(SEED)
  const [search, setSearch]   = useState('')
  const [roleFilter, setRole] = useState('all')
  const [page, setPage]       = useState(1)
  const [modal, setModal]     = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [delRow, setDelRow]   = useState(null)
  const [form, setForm]       = useState(EMPTY)
  const PAGE = 8

  const filtered = data.filter(r =>
    (roleFilter === 'all' || r.role === roleFilter) &&
    (r.name.toLowerCase().includes(search.toLowerCase()) || r.email.toLowerCase().includes(search.toLowerCase()) || r.username.toLowerCase().includes(search.toLowerCase()))
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const openAdd  = () => { setForm(EMPTY); setEditRow(null); setModal(true) }
  const openEdit = (row) => { setForm({ ...row, password: '' }); setEditRow(row); setModal(true) }
  const save = () => {
    const rec = { ...form, id: editRow ? editRow.id : Date.now(), joined: editRow ? editRow.joined : new Date().toISOString().split('T')[0], last_login: editRow?.last_login ?? '—' }
    setData(d => editRow ? d.map(r => r.id === editRow.id ? rec : r) : [...d, rec])
    setModal(false)
  }
  const del = () => { setData(d => d.filter(r => r.id !== delRow.id)); setDelRow(null) }
  const toggleStatus = (id) => setData(d => d.map(r => r.id === id ? { ...r, status: r.status === 'active' ? 'inactive' : 'active' } : r))
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const stats = [
    { label: 'Total Users', value: data.length, color: C.blue },
    { label: 'Admins', value: data.filter(r => r.role === 'admin').length, color: '#5b21b6' },
    { label: 'Staff', value: data.filter(r => r.role === 'staff').length, color: C.blue },
    { label: 'Residents', value: data.filter(r => r.role === 'resident').length, color: C.green },
    { label: 'Active', value: data.filter(r => r.status === 'active').length, color: C.green },
  ]

  const cols = [
    { label: 'User', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Avatar name={r.name} role={r.role} />
        <div>
          <div style={{ fontWeight: 600 }}>{r.name}</div>
          <div style={{ fontSize: '11.5px', color: C.textSub }}>@{r.username}</div>
        </div>
      </div>
    )},
    { label: 'Email', render: r => <span style={{ fontSize: '12.5px' }}>{r.email}</span> },
    { label: 'Role', render: r => <RoleBadge role={r.role} /> },
    { label: 'Status', render: r => <StatusBadge status={r.status} /> },
    { label: 'Joined', render: r => <span style={{ fontSize: '12px', color: C.textSub }}>{r.joined}</span> },
    { label: 'Last Login', render: r => <span style={{ fontSize: '12px', color: C.textSub }}>{r.last_login}</span> },
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title={r.status === 'active' ? 'Deactivate' : 'Activate'} onClick={() => toggleStatus(r.id)}
          hoverColor={r.status === 'active' ? '#d97706' : C.green}
          hoverBg={r.status === 'active' ? '#fef9c3' : C.greenLt}
          icon={r.status === 'active'
            ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>
          } />
        <IconBtn title="Edit" onClick={() => openEdit(r)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>} />
        <IconBtn title="Delete" onClick={() => setDelRow(r)} hoverColor="#dc2626" hoverBg="#fee2e2" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Users" subtitle="Manage admin staff and resident accounts"
        action={<Btn onClick={openAdd}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>Add User</Btn>} />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search users…">
        <div style={{ display: 'flex', gap: '6px' }}>
          {ROLES.map(r => <FilterPill key={r} label={r === 'all' ? 'All' : r.charAt(0).toUpperCase() + r.slice(1)} active={roleFilter === r} onClick={() => { setRole(r); setPage(1) }} />)}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No users found." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={modal} onClose={() => setModal(false)} title={editRow ? 'Edit User' : 'Add User'} width="460px"
        footer={<><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={save}>Save User</Btn></>}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Full Name" required><Input value={form.name} onChange={f('name')} placeholder="Juan Dela Cruz" /></Field>
          <Field label="Username" required><Input value={form.username} onChange={f('username')} placeholder="juandc" /></Field>
        </div>
        <Field label="Email" required><Input value={form.email} onChange={f('email')} type="email" placeholder="user@email.com" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Role"><Select value={form.role} onChange={f('role')}><option value="resident">Resident</option><option value="staff">Staff</option><option value="admin">Admin</option></Select></Field>
          <Field label="Status"><Select value={form.status} onChange={f('status')}><option value="active">Active</option><option value="inactive">Inactive</option></Select></Field>
        </div>
        <Field label={editRow ? 'New Password (leave blank to keep)' : 'Password'} required={!editRow}>
          <Input value={form.password} onChange={f('password')} type="password" placeholder={editRow ? 'Leave blank to keep current' : 'Min. 8 characters'} />
        </Field>
      </Modal>

      <ConfirmModal open={!!delRow} onClose={() => setDelRow(null)} onConfirm={del} message={`Delete user "${delRow?.name}"? Their account and all associated data will be permanently removed.`} />
    </div>
  )
}