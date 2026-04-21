import { useState } from 'react'
const C = { blue:'#1e3a8a', blueLt:'#eff6ff', border:'#e5eaf3', bg:'#eef3fb', white:'#ffffff', text:'#111827', sub:'#6b7280', green:'#16a34a', greenLt:'#dcfce7', amber:'#d97706', amberLt:'#fef9c3', red:'#dc2626' }

const STATUS = { pending: { bg:'#fef9c3', color:'#a16207', label:'Pending' }, processing: { bg:'#dbeafe', color:'#1e40af', label:'Processing' }, approved: { bg:'#dcfce7', color:'#166534', label:'Ready for Pickup' }, rejected: { bg:'#fee2e2', color:'#991b1b', label:'Rejected' } }
const DOC_TYPES = ['Barangay Clearance','Certificate of Residency','Certificate of Indigency','Business Permit','Certificate of Good Moral Character','Other']
const SEED = [
  { id: 1, doc: 'Barangay Clearance',       purpose: 'Employment',         status: 'approved',    filed: 'Dec 12, 2024', note: 'Ready for pickup. Bring 1 valid ID.' },
  { id: 2, doc: 'Certificate of Residency', purpose: 'Bank account',       status: 'processing',  filed: 'Dec 13, 2024', note: '' },
  { id: 3, doc: 'Certificate of Indigency', purpose: 'Scholarship',        status: 'pending',     filed: 'Dec 14, 2024', note: '' },
]

export default function UserRequests() {
  const [requests, setRequests] = useState(SEED)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ doc: '', purpose: '', notes: '' })
  const [detail, setDetail] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const submit = () => {
    if (!form.doc || !form.purpose) return
    setRequests(p => [...p, { id: Date.now(), doc: form.doc, purpose: form.purpose, status: 'pending', filed: new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' }), note: '' }])
    setForm({ doc: '', purpose: '', notes: '' })
    setShowForm(false)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3500)
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>My Document Requests</h1>
          <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Request official barangay documents and track their status.</p>
        </div>
        <button onClick={() => setShowForm(v => !v)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 18px', background: C.blue, color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '13.5px', cursor: 'pointer' }}>
          {showForm ? '✕ Cancel' : '+ New Request'}
        </button>
      </div>

      {submitted && (
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px', fontSize: '13.5px', color: '#166534', fontWeight: 600 }}>
          ✓ Request submitted! We'll process it within 1–3 business days.
        </div>
      )}

      {/* Info banner */}
      <div style={{ background: C.blueLt, border: `1px solid #bfdbfe`, borderRadius: '10px', padding: '12px 16px', marginBottom: '18px', display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '1px', flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <p style={{ fontSize: '12.5px', color: '#1e40af', margin: 0, lineHeight: 1.6 }}>
          Documents are typically processed within <strong>1–3 business days</strong>. Please bring a valid ID and the reference number when claiming your document at the Barangay Hall.
        </p>
      </div>

      {/* Request form */}
      {showForm && (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', marginBottom: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: C.text, margin: '0 0 16px' }}>Request a Document</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Document Type <span style={{ color: '#ef4444' }}>*</span></label>
              <select value={form.doc} onChange={f('doc')} style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${C.border}`, fontSize: '13px', color: C.text, background: C.white, outline: 'none', boxSizing: 'border-box', cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>
                <option value="">Select document type…</option>
                {DOC_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Purpose <span style={{ color: '#ef4444' }}>*</span></label>
              <input value={form.purpose} onChange={f('purpose')} placeholder="e.g. Employment, Scholarship, Loan…" style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${C.border}`, fontSize: '13px', color: C.text, outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter,sans-serif' }} />
            </div>
          </div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>Additional Notes (optional)</label>
            <textarea value={form.notes} onChange={f('notes')} rows={2} placeholder="Any other details the barangay should know…" style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${C.border}`, fontSize: '13px', color: C.text, resize: 'none', outline: 'none', boxSizing: 'border-box', fontFamily: 'Inter,sans-serif' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <button onClick={() => setShowForm(false)} style={{ padding: '7px 16px', borderRadius: '8px', border: `1px solid ${C.border}`, background: C.white, fontSize: '13px', cursor: 'pointer', color: C.text }}>Cancel</button>
            <button onClick={submit} style={{ padding: '7px 18px', borderRadius: '8px', border: 'none', background: C.blue, color: '#fff', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}>Submit Request</button>
          </div>
        </div>
      )}

      {/* Requests list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {requests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', background: C.white, borderRadius: '14px', border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📄</div>
            <p style={{ fontWeight: 700, color: C.text, margin: '0 0 4px' }}>No requests yet</p>
            <p style={{ fontSize: '13px', color: C.sub, margin: 0 }}>Click "New Request" to submit your first document request.</p>
          </div>
        ) : requests.map(r => {
          const s = STATUS[r.status]
          return (
            <div key={r.id} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '16px 18px', display: 'flex', alignItems: 'center', gap: '14px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', cursor: 'pointer' }}
              onClick={() => setDetail(detail?.id === r.id ? null : r)}>
              <div style={{ width: '36px', height: '36px', background: C.blueLt, borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, color: C.text }}>{r.doc}</div>
                <div style={{ fontSize: '12px', color: C.sub }}>Purpose: {r.purpose} · Filed {r.filed}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px', background: s.bg, color: s.color }}>{s.label}</span>
                <span style={{ fontFamily: 'monospace', fontSize: '11.5px', color: C.sub }}>#{String(r.id).padStart(5,'0')}</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Detail drawer */}
      {detail && (
        <div style={{ marginTop: '14px', background: '#f8faff', border: `1px solid #bfdbfe`, borderRadius: '12px', padding: '18px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <span style={{ fontSize: '14px', fontWeight: 700, color: C.text }}>Request Details — Ref #{String(detail.id).padStart(5,'0')}</span>
            <button onClick={() => setDetail(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.sub, fontSize: '16px' }}>✕</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {[{ l:'Document', v: detail.doc }, { l:'Purpose', v: detail.purpose }, { l:'Filed On', v: detail.filed }, { l:'Status', v: STATUS[detail.status].label }, { l:'Reference', v: `#${String(detail.id).padStart(5,'0')}` }].map(({ l, v }) => (
              <div key={l} style={{ background: C.white, borderRadius: '8px', padding: '10px 12px', border: `1px solid ${C.border}` }}>
                <div style={{ fontSize: '10px', fontWeight: 700, color: C.sub, textTransform: 'uppercase', marginBottom: '3px' }}>{l}</div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: C.text }}>{v}</div>
              </div>
            ))}
          </div>
          {detail.note && (
            <div style={{ marginTop: '10px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '10px 12px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#166534' }}>Barangay Note: </span>
              <span style={{ fontSize: '12.5px', color: '#166534' }}>{detail.note}</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}