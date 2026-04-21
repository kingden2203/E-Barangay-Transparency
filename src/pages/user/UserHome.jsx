import { useState } from 'react'

const C = { blue: '#1e3a8a', blueLt: '#eff6ff', green: '#16a34a', greenLt: '#dcfce7', amber: '#d97706', amberLt: '#fef9c3', red: '#dc2626', redLt: '#fee2e2', border: '#e5eaf3', text: '#111827', sub: '#6b7280', grayLt: '#f3f6fb', white: '#ffffff' }

function Card({ children, style = {} }) {
  return <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', ...style }}>{children}</div>
}

function SectionTitle({ title, action, onAction }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
      <h2 style={{ fontSize: '15px', fontWeight: 700, color: C.text, margin: 0 }}>{title}</h2>
      {action && <button onClick={onAction} style={{ fontSize: '12.5px', fontWeight: 600, color: C.blue, background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }}>{action} →</button>}
    </div>
  )
}

function StatusPill({ status }) {
  const map = {
    pending:    { bg: '#fef9c3', color: '#a16207' },
    processing: { bg: '#dbeafe', color: '#1e40af' },
    approved:   { bg: '#dcfce7', color: '#166534' },
    rejected:   { bg: '#fee2e2', color: '#991b1b' },
    resolved:   { bg: '#dcfce7', color: '#166534' },
    open:       { bg: '#fef3c7', color: '#92400e' },
    ongoing:    { bg: '#dbeafe', color: '#1e40af' },
    completed:  { bg: '#dcfce7', color: '#166534' },
    upcoming:   { bg: '#ede9fe', color: '#5b21b6' },
  }
  const s = map[status] ?? { bg: '#f3f4f6', color: '#6b7280' }
  return <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 9px', borderRadius: '20px', background: s.bg, color: s.color, textTransform: 'capitalize', whiteSpace: 'nowrap' }}>{status}</span>
}

const GREET = () => { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening' }

// Sample data
const MY_REQUESTS = [
  { id: 1, doc: 'Barangay Clearance',       purpose: 'Employment',        status: 'approved',   date: '2024-12-10', ref: '#00001' },
  { id: 2, doc: 'Certificate of Indigency', purpose: 'Scholarship',       status: 'processing', date: '2024-12-13', ref: '#00002' },
]
const MY_COMPLAINTS = [
  { id: 1, subject: 'Noise disturbance from neighbor', category: 'Noise Complaint', status: 'open',     date: '2024-12-14', ref: '#00001' },
  { id: 2, subject: 'Clogged drainage Purok 3',        category: 'Flooding',        status: 'resolved', date: '2024-12-05', ref: '#00002' },
]
const UPCOMING_EVENTS = [
  { id: 1, title: 'Barangay Assembly Q4',       date: 'Dec 15', time: '8:00 AM',  venue: 'Barangay Hall',  type: 'event' },
  { id: 2, title: 'Free Medical Mission',        date: 'Dec 20', time: '7:00 AM',  venue: 'Covered Court',  type: 'event' },
  { id: 3, title: 'Water Service Interruption', date: 'Dec 12', time: null,        venue: null,             type: 'announcement' },
]
const RECENT_PROJECTS = [
  { id: 1, title: 'Road Concreting — Purok 3–5', status: 'ongoing',   progress: 48, budget: '₱2.5M' },
  { id: 2, title: 'Health Center Expansion',      status: 'ongoing',   progress: 25, budget: '₱3.2M' },
  { id: 3, title: 'Solar Street Lighting',         status: 'completed', progress: 100, budget: '₱960K' },
]
const QUICK_DOCS = [
  { label: 'Barangay Clearance', icon: '📄' },
  { label: 'Certificate of Residency', icon: '🏠' },
  { label: 'Certificate of Indigency', icon: '📋' },
  { label: 'Business Permit', icon: '🏪' },
]

export default function UserHome({ onNavigate }) {
  const [requesting, setRequesting] = useState(null)

  return (
    <div>
      {/* Greeting banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)',
        borderRadius: '16px', padding: '24px 28px', marginBottom: '20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        overflow: 'hidden', position: 'relative',
      }}>
        <div style={{ position: 'absolute', right: '-20px', top: '-20px', width: '160px', height: '160px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', right: '60px', bottom: '-40px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#fff', margin: '0 0 4px' }}>
            {GREET()}, Juan! 👋
          </h1>
          <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.7)', margin: 0 }}>
            Welcome to your Barangay Block Chain resident portal.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
          <button onClick={() => onNavigate('requests')} style={{
            padding: '9px 18px', background: '#fff', color: C.blue,
            border: 'none', borderRadius: '9px', fontWeight: 700, fontSize: '13px',
            cursor: 'pointer', fontFamily: 'Inter,sans-serif',
          }}>Request Document</button>
          <button onClick={() => onNavigate('complaints')} style={{
            padding: '9px 18px', background: 'rgba(255,255,255,0.15)', color: '#fff',
            border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '9px', fontWeight: 600, fontSize: '13px',
            cursor: 'pointer', fontFamily: 'Inter,sans-serif',
          }}>File Complaint</button>
        </div>
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '20px' }}>
        {[
          { label: 'Pending Requests',  value: 1, sub: 'Doc requests',     color: '#d97706', bg: '#fef9c3', icon: '📬' },
          { label: 'Active Complaints', value: 1, sub: 'Needs attention',  color: '#dc2626', bg: '#fee2e2', icon: '📢' },
          { label: 'Upcoming Events',   value: 2, sub: 'This month',       color: '#7c3aed', bg: '#ede9fe', icon: '📅' },
          { label: 'Documents Ready',   value: 1, sub: 'Ready for pickup', color: C.green,   bg: C.greenLt, icon: '✅' },
        ].map((s, i) => (
          <Card key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '16px 18px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
              {s.icon}
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 800, color: C.text, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '12px', color: C.sub, marginTop: '2px' }}>{s.label}</div>
              <div style={{ fontSize: '11px', color: s.color, fontWeight: 500 }}>{s.sub}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick request shortcuts */}
      <Card style={{ marginBottom: '20px' }}>
        <SectionTitle title="Quick Document Request" action="View all docs" onAction={() => onNavigate('documents')} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
          {QUICK_DOCS.map((d, i) => (
            <button key={i} onClick={() => { onNavigate('requests'); setRequesting(d.label) }} style={{
              padding: '14px 12px', background: C.grayLt, border: `1px solid ${C.border}`,
              borderRadius: '10px', cursor: 'pointer', textAlign: 'center',
              fontFamily: 'Inter,sans-serif', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#bfdbfe' }}
            onMouseLeave={e => { e.currentTarget.style.background = C.grayLt; e.currentTarget.style.borderColor = C.border }}
            >
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>{d.icon}</div>
              <div style={{ fontSize: '12px', fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{d.label}</div>
            </button>
          ))}
        </div>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>

        {/* My Requests */}
        <Card>
          <SectionTitle title="My Document Requests" action="View all" onAction={() => onNavigate('requests')} />
          {MY_REQUESTS.length === 0 ? (
            <p style={{ fontSize: '13px', color: C.sub, textAlign: 'center', padding: '20px 0' }}>No requests yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {MY_REQUESTS.map(r => (
                <div key={r.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: C.grayLt, borderRadius: '9px', gap: '10px' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.doc}</div>
                    <div style={{ fontSize: '11.5px', color: C.sub }}>{r.ref} · {r.date}</div>
                  </div>
                  <StatusPill status={r.status} />
                </div>
              ))}
            </div>
          )}
          <button onClick={() => onNavigate('requests')} style={{
            marginTop: '12px', width: '100%', padding: '9px', background: C.blueLt,
            border: `1px solid #bfdbfe`, borderRadius: '9px', color: C.blue,
            fontWeight: 600, fontSize: '13px', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
          }}>+ New Request</button>
        </Card>

        {/* My Complaints */}
        <Card>
          <SectionTitle title="My Complaints" action="View all" onAction={() => onNavigate('complaints')} />
          {MY_COMPLAINTS.length === 0 ? (
            <p style={{ fontSize: '13px', color: C.sub, textAlign: 'center', padding: '20px 0' }}>No complaints filed.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {MY_COMPLAINTS.map(c => (
                <div key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: C.grayLt, borderRadius: '9px', gap: '10px' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: C.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.subject}</div>
                    <div style={{ fontSize: '11.5px', color: C.sub }}>{c.ref} · {c.category}</div>
                  </div>
                  <StatusPill status={c.status} />
                </div>
              ))}
            </div>
          )}
          <button onClick={() => onNavigate('complaints')} style={{
            marginTop: '12px', width: '100%', padding: '9px', background: '#fff5f5',
            border: '1px solid #fecaca', borderRadius: '9px', color: '#dc2626',
            fontWeight: 600, fontSize: '13px', cursor: 'pointer', fontFamily: 'Inter,sans-serif',
          }}>+ File Complaint</button>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Upcoming Events */}
        <Card>
          <SectionTitle title="Upcoming Events & Notices" action="See all" onAction={() => onNavigate('events')} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {UPCOMING_EVENTS.map(e => (
              <div key={e.id} style={{ display: 'flex', gap: '10px', padding: '10px 12px', background: C.grayLt, borderRadius: '9px' }}>
                <div style={{ width: '38px', height: '38px', background: e.type === 'announcement' ? '#fef9c3' : '#eff6ff', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: '8px', fontWeight: 700, color: e.type === 'announcement' ? '#a16207' : C.blue, textTransform: 'uppercase' }}>{e.date.split(' ')[0]}</span>
                  <span style={{ fontSize: '14px', fontWeight: 800, color: e.type === 'announcement' ? '#a16207' : C.blue, lineHeight: 1 }}>{e.date.split(' ')[1]}</span>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: C.text, lineHeight: 1.3 }}>{e.title}</div>
                  <div style={{ fontSize: '11.5px', color: C.sub, marginTop: '2px' }}>
                    {e.time && `${e.time} · `}{e.venue ?? 'Announcement'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Projects */}
        <Card>
          <SectionTitle title="Barangay Projects" action="See all" onAction={() => onNavigate('projects')} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {RECENT_PROJECTS.map(p => (
              <div key={p.id} style={{ padding: '10px 12px', background: C.grayLt, borderRadius: '9px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: C.text }}>{p.title}</span>
                  <StatusPill status={p.status} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <div style={{ flex: 1, height: '5px', background: '#e5eaf3', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${p.progress}%`, background: p.progress === 100 ? '#22c55e' : C.blue, borderRadius: '3px' }} />
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: C.sub, whiteSpace: 'nowrap' }}>{p.progress}% · {p.budget}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}