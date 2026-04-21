import { useState } from 'react'
const C = { blue:'#1e3a8a', blueLt:'#eff6ff', border:'#e5eaf3', bg:'#eef3fb', white:'#fff', text:'#111827', sub:'#6b7280', red:'#dc2626', redLt:'#fee2e2', green:'#16a34a', greenLt:'#dcfce7', amber:'#d97706', amberLt:'#fef9c3' }
const STATUS = { open: { bg:'#fee2e2', color:'#991b1b', label:'Open' }, processing: { bg:'#dbeafe', color:'#1e40af', label:'Processing' }, resolved: { bg:'#dcfce7', color:'#166534', label:'Resolved' }, rejected: { bg:'#f3f4f6', color:'#6b7280', label:'Rejected' } }
const CATEGORIES = ['Noise Complaint','Garbage','Flooding','Illegal Structure','Lighting','Peace & Order','Other']
const SEED = [
  { id: 1, subject: 'Loud music from neighbor', category: 'Noise Complaint', description: 'Neighbor plays loud music past midnight every weekend.', status: 'open', filed: 'Dec 14, 2024', response: '' },
  { id: 2, subject: 'Broken street light',       category: 'Lighting',        description: 'Street light at corner of Purok 3 has been out for a month.', status: 'resolved', filed: 'Nov 28, 2024', response: 'Coordinated with meralco. Light replaced on Dec 5.' },
]

export default function UserComplaints() {
  const [list, setList] = useState(SEED)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ subject: '', category: '', description: '' })
  const [detail, setDetail] = useState(null)
  const [done, setDone] = useState(false)
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const submit = () => {
    if (!form.subject || !form.category || !form.description) return
    setList(p => [...p, { id: Date.now(), ...form, status: 'open', filed: new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}), response: '' }])
    setForm({ subject: '', category: '', description: '' })
    setShowForm(false); setDone(true); setTimeout(() => setDone(false), 3500)
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>My Complaints</h1>
          <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>File and track your concerns with the barangay.</p>
        </div>
        <button onClick={() => setShowForm(v => !v)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 18px', background: C.red, color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '13.5px', cursor: 'pointer' }}>
          {showForm ? '✕ Cancel' : '+ File Complaint'}
        </button>
      </div>

      {done && <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px', fontSize: '13.5px', color: '#166534', fontWeight: 600 }}>✓ Complaint submitted! The barangay will review and respond shortly.</div>}

      {showForm && (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', marginBottom: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: C.text, margin: '0 0 16px' }}>File a New Complaint</h3>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Subject <span style={{ color:'#ef4444' }}>*</span></label>
            <input value={form.subject} onChange={f('subject')} placeholder="Brief title of your complaint" style={{ width:'100%', padding:'8px 12px', borderRadius:'8px', border:`1px solid ${C.border}`, fontSize:'13px', outline:'none', boxSizing:'border-box', fontFamily:'Inter,sans-serif' }} />
          </div>
          <div style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Category <span style={{ color:'#ef4444' }}>*</span></label>
            <select value={form.category} onChange={f('category')} style={{ width:'100%', padding:'8px 12px', borderRadius:'8px', border:`1px solid ${C.border}`, fontSize:'13px', outline:'none', boxSizing:'border-box', cursor:'pointer', fontFamily:'Inter,sans-serif', background: C.white }}>
              <option value="">Select a category…</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Description <span style={{ color:'#ef4444' }}>*</span></label>
            <textarea value={form.description} onChange={f('description')} rows={4} placeholder="Describe the issue in detail. Include location, time, and relevant information…" style={{ width:'100%', padding:'8px 12px', borderRadius:'8px', border:`1px solid ${C.border}`, fontSize:'13px', resize:'none', outline:'none', boxSizing:'border-box', fontFamily:'Inter,sans-serif' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <button onClick={() => setShowForm(false)} style={{ padding:'7px 16px', borderRadius:'8px', border:`1px solid ${C.border}`, background: C.white, fontSize:'13px', cursor:'pointer', color: C.text }}>Cancel</button>
            <button onClick={submit} style={{ padding:'7px 18px', borderRadius:'8px', border:'none', background: C.red, color:'#fff', fontSize:'13px', fontWeight:600, cursor:'pointer' }}>Submit Complaint</button>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {list.map(r => {
          const s = STATUS[r.status]
          const isOpen = detail?.id === r.id
          return (
            <div key={r.id} style={{ background: C.white, border: `1px solid ${isOpen ? '#93c5fd' : C.border}`, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }} onClick={() => setDetail(isOpen ? null : r)}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: { open:'#ef4444', processing:'#3b82f6', resolved:'#22c55e', rejected:'#9ca3af' }[r.status], flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: C.text }}>{r.subject}</div>
                  <div style={{ fontSize: '12px', color: C.sub }}>{r.category} · Filed {r.filed}</div>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px', background: s.bg, color: s.color, flexShrink: 0 }}>{s.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0)', transition: 'transform 0.2s' }}><polyline points="6 9 12 15 18 9"/></svg>
              </div>
              {isOpen && (
                <div style={{ padding: '0 18px 16px', borderTop: `1px solid ${C.border}`, paddingTop: '14px' }}>
                  <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.7, margin: '0 0 12px' }}>{r.description}</p>
                  {r.response
                    ? <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '12px 14px' }}>
                        <p style={{ fontSize: '11px', fontWeight: 700, color: '#166534', textTransform: 'uppercase', margin: '0 0 4px' }}>Barangay Response</p>
                        <p style={{ fontSize: '13px', color: '#166534', margin: 0, lineHeight: 1.6 }}>{r.response}</p>
                      </div>
                    : <p style={{ fontSize: '12.5px', color: C.sub, fontStyle: 'italic', margin: 0 }}>Awaiting response from the barangay…</p>
                  }
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}