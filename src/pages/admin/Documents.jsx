import { useState, useRef } from 'react'
import { PageHeader, StatBar, Toolbar, FilterPill, Table, Pagination, Modal, ConfirmModal, Field, Input, Select, Btn, IconBtn, C } from './AdminUI'

const SEED = [
  { id: 1, title: 'Barangay Ordinance No. 2024-01', category: 'ordinance',   year: 2024, size: '245 KB', date: '2024-03-15', downloads: 128, file: 'ordinance-2024-01.pdf' },
  { id: 2, title: 'Resolution No. 2024-05',          category: 'resolution',  year: 2024, size: '182 KB', date: '2024-05-20', downloads: 74,  file: 'resolution-2024-05.pdf' },
  { id: 3, title: 'Annual Budget Report 2024',        category: 'report',      year: 2024, size: '1.2 MB', date: '2024-01-10', downloads: 312, file: 'budget-report-2024.pdf' },
  { id: 4, title: 'Barangay Certificate Template',    category: 'certificate', year: 2024, size: '88 KB',  date: '2024-02-08', downloads: 560, file: 'cert-template.pdf' },
  { id: 5, title: 'Q3 Project Status Report',         category: 'report',      year: 2024, size: '640 KB', date: '2024-10-01', downloads: 89,  file: 'q3-status-report.pdf' },
  { id: 6, title: 'Barangay Ordinance No. 2023-08',   category: 'ordinance',   year: 2023, size: '198 KB', date: '2023-08-22', downloads: 234, file: 'ordinance-2023-08.pdf' },
  { id: 7, title: 'Community Health Survey 2024',     category: 'report',      year: 2024, size: '920 KB', date: '2024-11-05', downloads: 44,  file: 'health-survey-2024.pdf' },
]

const CATEGORIES = ['all', 'ordinance', 'resolution', 'report', 'certificate', 'notice', 'other']
const CAT_COLORS = {
  ordinance:   { bg: '#dbeafe', color: '#1e40af' },
  resolution:  { bg: '#fef9c3', color: '#a16207' },
  report:      { bg: '#f3f4f6', color: '#374151' },
  certificate: { bg: '#dcfce7', color: '#166534' },
  notice:      { bg: '#fde8d8', color: '#9a3412' },
  other:       { bg: '#f3f4f6', color: '#6b7280' },
}

const EMPTY = { title: '', category: 'ordinance', year: new Date().getFullYear(), notes: '', file: null }

export default function Documents() {
  const [data, setData]       = useState(SEED)
  const [search, setSearch]   = useState('')
  const [catFilter, setCat]   = useState('all')
  const [page, setPage]       = useState(1)
  const [modal, setModal]     = useState(false)
  const [editRow, setEditRow] = useState(null)
  const [delRow, setDelRow]   = useState(null)
  const [form, setForm]       = useState(EMPTY)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()
  const PAGE = 6

  const filtered = data.filter(r =>
    (catFilter === 'all' || r.category === catFilter) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  )
  const paged = filtered.slice((page - 1) * PAGE, page * PAGE)

  const openAdd  = () => { setForm(EMPTY); setEditRow(null); setModal(true) }
  const openEdit = (row) => { setForm({ ...row, file: null }); setEditRow(row); setModal(true) }
  const save = () => {
    const rec = { ...form, id: editRow ? editRow.id : Date.now(), date: new Date().toISOString().split('T')[0], downloads: editRow ? editRow.downloads : 0, size: form.file ? `${(form.file.size / 1024).toFixed(0)} KB` : (editRow?.size ?? '—'), file: form.file?.name ?? editRow?.file ?? '—' }
    setData(d => editRow ? d.map(r => r.id === editRow.id ? rec : r) : [...d, rec])
    setModal(false)
  }
  const del = () => { setData(d => d.filter(r => r.id !== delRow.id)); setDelRow(null) }
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))
  const handleFile = (file) => { if (file) setForm(p => ({ ...p, file })) }

  const catBadge = (cat) => {
    const s = CAT_COLORS[cat] ?? CAT_COLORS.other
    return <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', background: s.bg, color: s.color, textTransform: 'capitalize' }}>{cat}</span>
  }

  const stats = [
    { label: 'Total Docs', value: data.length, color: C.blue },
    { label: 'Ordinances', value: data.filter(r => r.category === 'ordinance').length, color: C.blue },
    { label: 'Reports', value: data.filter(r => r.category === 'report').length, color: '#d97706' },
    { label: 'Total Downloads', value: data.reduce((a, r) => a + r.downloads, 0).toLocaleString(), color: C.green },
  ]

  const cols = [
    { label: 'Document', render: r => (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '32px', height: '32px', background: '#eff6ff', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <div>
          <div style={{ fontWeight: 600 }}>{r.title}</div>
          <div style={{ fontSize: '11.5px', color: C.textSub }}>{r.file}</div>
        </div>
      </div>
    )},
    { label: 'Category', render: r => catBadge(r.category) },
    { label: 'Year', key: 'year' },
    { label: 'Size', key: 'size' },
    { label: 'Downloads', render: r => <span style={{ fontWeight: 600 }}>{r.downloads.toLocaleString()}</span> },
    { label: 'Uploaded', key: 'date' },
    { label: '', render: r => (
      <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end' }}>
        <IconBtn title="Download" hoverColor={C.green} hoverBg={C.greenLt} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>} />
        <IconBtn title="Edit" onClick={() => openEdit(r)} icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>} />
        <IconBtn title="Delete" onClick={() => setDelRow(r)} hoverColor="#dc2626" hoverBg="#fee2e2" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>} />
      </div>
    )},
  ]

  return (
    <div>
      <PageHeader title="Documents" subtitle="Upload and manage official barangay documents"
        action={<Btn onClick={openAdd}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>Upload Document</Btn>} />
      <StatBar stats={stats} />
      <Toolbar search={search} onSearch={v => { setSearch(v); setPage(1) }} placeholder="Search documents…">
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {CATEGORIES.map(s => <FilterPill key={s} label={s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)} active={catFilter === s} onClick={() => { setCat(s); setPage(1) }} />)}
        </div>
      </Toolbar>
      <Table columns={cols} data={paged} emptyMsg="No documents uploaded yet." />
      <Pagination page={page} total={filtered.length} pageSize={PAGE} onChange={setPage} />

      <Modal open={modal} onClose={() => setModal(false)} title={editRow ? 'Edit Document' : 'Upload Document'} width="500px"
        footer={<><Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn><Btn onClick={save}>{editRow ? 'Save Changes' : 'Upload'}</Btn></>}>
        <Field label="Document Title" required><Input value={form.title} onChange={f('title')} placeholder="e.g. Barangay Ordinance No. 2024-01" /></Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Category"><Select value={form.category} onChange={f('category')}>{CATEGORIES.filter(c => c !== 'all').map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}</Select></Field>
          <Field label="Year"><Input value={form.year} onChange={f('year')} type="number" /></Field>
        </div>
        {/* Drop zone */}
        <Field label={editRow ? 'Replace File (optional)' : 'File'} required={!editRow}>
          <div
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragOver ? C.blue : C.border}`,
              borderRadius: '10px', padding: '24px 16px', textAlign: 'center',
              cursor: 'pointer', background: dragOver ? C.blueLt : C.grayLt,
              transition: 'all 0.15s',
            }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ margin: '0 auto 8px', display: 'block' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            {form.file
              ? <p style={{ fontSize: '13px', fontWeight: 600, color: C.blue }}>{form.file.name}</p>
              : <><p style={{ fontSize: '13px', color: C.text, fontWeight: 500 }}>Click or drag & drop file here</p><p style={{ fontSize: '11.5px', color: C.textSub }}>PDF, DOC, DOCX — max 20 MB</p></>
            }
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />
          </div>
        </Field>
      </Modal>

      <ConfirmModal open={!!delRow} onClose={() => setDelRow(null)} onConfirm={del} message={`Delete "${delRow?.title}"? The file will be permanently removed.`} />
    </div>
  )
}