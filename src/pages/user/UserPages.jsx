import { useState } from 'react'
const C = { blue:'#1e3a8a', blueLt:'#eff6ff', border:'#e5eaf3', bg:'#eef3fb', white:'#fff', text:'#111827', sub:'#6b7280', green:'#16a34a', greenLt:'#dcfce7', amber:'#d97706', amberLt:'#fef9c3', red:'#dc2626', redLt:'#fee2e2' }

// ─── EVENTS ──────────────────────────────────────────────────────────────────
const EVENTS_DATA = [
  { id:1, title:'Barangay Assembly — Q4', type:'event', date:'Dec 15, 2024', time:'8:00 AM', venue:'Barangay Hall', pinned:true, desc:'Quarterly assembly open to all residents. Budget updates and project status will be presented.' },
  { id:2, title:'Free Medical & Dental Mission', type:'event', date:'Dec 20, 2024', time:'7:00 AM', venue:'Covered Court', pinned:false, desc:'Free medical check-up and dental services for all barangay residents. Bring your Barangay ID.' },
  { id:3, title:'Senior Citizens Christmas Party', type:'event', date:'Dec 22, 2024', time:'10:00 AM', venue:'Barangay Hall', pinned:false, desc:'Annual Christmas celebration. Gift-giving and lunch will be provided for all seniors.' },
  { id:4, title:'Water Service Interruption Notice', type:'announcement', date:'Dec 12, 2024', time:null, venue:null, pinned:true, desc:'Water service will be interrupted from 8AM to 5PM for scheduled maintenance of the main waterline. Please store water in advance.' },
  { id:5, title:'Barangay Fiesta 2025', type:'event', date:'Jan 15, 2025', time:'9:00 AM', venue:'Barangay Plaza', pinned:false, desc:'Annual barangay fiesta celebration. All residents are welcome to join the festivities.' },
]

export function UserEvents() {
  const [tab, setTab] = useState('all')
  const list = EVENTS_DATA.filter(e => tab === 'all' || e.type === tab)
  const pinned = list.filter(e => e.pinned)
  const regular = list.filter(e => !e.pinned)

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>Events & Announcements</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Stay updated on all barangay activities and official notices.</p>
      </div>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '18px' }}>
        {[['all','All'],['event','Events'],['announcement','Announcements']].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ padding: '6px 16px', borderRadius: '20px', border: `1px solid ${tab===k ? C.blue : C.border}`, background: tab===k ? C.blue : C.white, color: tab===k ? '#fff' : C.sub, fontSize: '12.5px', fontWeight: 500, cursor: 'pointer' }}>{l}</button>
        ))}
      </div>
      {pinned.length > 0 && (
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, color: C.sub, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>📌 Pinned</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {pinned.map(e => <EventCard key={e.id} e={e} />)}
          </div>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {regular.map(e => <EventCard key={e.id} e={e} />)}
      </div>
    </div>
  )
}

function EventCard({ e }) {
  const [open, setOpen] = useState(false)
  const isAnn = e.type === 'announcement'
  return (
    <div style={{ background: C.white, border: `1px solid ${e.pinned ? '#93c5fd' : C.border}`, borderRadius: '12px', overflow: 'hidden' }}>
      <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }} onClick={() => setOpen(v => !v)}>
        <div style={{ width: '46px', flexShrink: 0, textAlign: 'center' }}>
          {isAnn
            ? <div style={{ width: '36px', height: '36px', background: C.amberLt, borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>📢</div>
            : <><div style={{ background: C.blue, borderRadius: '5px 5px 0 0', padding: '1px 4px', fontSize: '9px', fontWeight: 700, color: '#fff', textTransform: 'uppercase' }}>{e.date.split(' ')[0]}</div>
               <div style={{ background: C.white, border: `1px solid ${C.border}`, borderTop: 'none', borderRadius: '0 0 5px 5px', fontSize: '18px', fontWeight: 800, color: C.text, lineHeight: '1.4', textAlign: 'center' }}>{e.date.split(' ')[1].replace(',','')}</div></>
          }
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
            {e.pinned && <span style={{ fontSize: '10px', fontWeight: 600, background: '#ede9fe', color: '#6d28d9', padding: '1px 6px', borderRadius: '10px' }}>Pinned</span>}
            {isAnn && <span style={{ fontSize: '10px', fontWeight: 600, background: C.amberLt, color: '#92400e', padding: '1px 6px', borderRadius: '10px' }}>Notice</span>}
          </div>
          <div style={{ fontWeight: 600, color: C.text }}>{e.title}</div>
          <div style={{ fontSize: '12px', color: C.sub }}>
            {e.time && `${e.time} · `}{e.venue && `📍 ${e.venue} · `}{e.date}
          </div>
        </div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }}><polyline points="6 9 12 15 18 9"/></svg>
      </div>
      {open && <div style={{ padding: '0 18px 16px', borderTop: `1px solid ${C.border}`, paddingTop: '12px' }}><p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.7, margin: 0 }}>{e.desc}</p></div>}
    </div>
  )
}

// ─── DOCUMENTS ───────────────────────────────────────────────────────────────
const DOCS_DATA = [
  { id:1, title:'Barangay Ordinance No. 2024-01', category:'ordinance',   year:2024, size:'245 KB', date:'Mar 15, 2024' },
  { id:2, title:'Resolution No. 2024-05',          category:'resolution',  year:2024, size:'182 KB', date:'May 20, 2024' },
  { id:3, title:'Annual Budget Report 2024',        category:'report',      year:2024, size:'1.2 MB', date:'Jan 10, 2024' },
  { id:4, title:'Barangay Certificate Template',    category:'certificate', year:2024, size:'88 KB',  date:'Feb 8, 2024' },
  { id:5, title:'Q3 Project Status Report',         category:'report',      year:2024, size:'640 KB', date:'Oct 1, 2024' },
  { id:6, title:'Community Health Survey 2024',     category:'report',      year:2024, size:'920 KB', date:'Nov 5, 2024' },
]
const CAT_BADGE = { ordinance:'#1e40af:#dbeafe', resolution:'#a16207:#fef9c3', report:'#374151:#f3f4f6', certificate:'#166534:#dcfce7', notice:'#9a3412:#fde8d8', other:'#6b7280:#f3f4f6' }

export function UserDocuments() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('all')
  const list = DOCS_DATA.filter(d => (cat === 'all' || d.category === cat) && d.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>Public Documents</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Download official barangay documents, ordinances, and reports.</p>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', background: C.white, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '7px 12px', flex: '0 0 200px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search documents…" style={{ border:'none', background:'transparent', outline:'none', fontSize:'13px', fontFamily:'Inter,sans-serif' }} />
        </div>
        {['all','ordinance','resolution','report','certificate'].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ padding:'6px 14px', borderRadius:'20px', border:`1px solid ${cat===c ? C.blue : C.border}`, background: cat===c ? C.blue : C.white, color: cat===c ? '#fff' : C.sub, fontSize:'12.5px', fontWeight:500, cursor:'pointer' }}>
            {c === 'all' ? 'All' : c.charAt(0).toUpperCase()+c.slice(1)}
          </button>
        ))}
      </div>
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        {list.map((d, i) => {
          const [color, bg] = (CAT_BADGE[d.category] ?? CAT_BADGE.other).split(':')
          return (
            <div key={d.id} style={{ padding: '12px 18px', display: 'flex', alignItems: 'center', gap: '14px', borderBottom: i < list.length-1 ? `1px solid ${C.border}` : 'none' }}
              onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ width: '34px', height: '34px', background: C.blueLt, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, color: C.text }}>{d.title}</div>
                <div style={{ fontSize: '12px', color: C.sub }}>{d.size} · {d.date}</div>
              </div>
              <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', background: bg, color, textTransform: 'capitalize' }}>{d.category}</span>
              <button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '7px', border: `1px solid ${C.border}`, background: C.white, color: C.blue, fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                Download
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── OFFICIALS ───────────────────────────────────────────────────────────────
const OFFICIALS_DATA = [
  { id:1, name:'Ricardo M. Santos', position:'Barangay Captain', committee:'—', email:'rsantos@brgy.gov.ph', phone:'09171234567', term:'2023–2025' },
  { id:2, name:'Maria L. Reyes', position:'Barangay Kagawad', committee:'Committee on Health', email:'mreyes@brgy.gov.ph', phone:'09181234568', term:'2023–2025' },
  { id:3, name:'Jose P. Cruz', position:'Barangay Kagawad', committee:'Committee on Infrastructure', email:'jcruz@brgy.gov.ph', phone:'09191234569', term:'2023–2025' },
  { id:4, name:'Ana G. Dela Cruz', position:'Barangay Kagawad', committee:'Committee on Education', email:'adelacruz@brgy.gov.ph', phone:'09201234570', term:'2023–2025' },
  { id:5, name:'Roberto T. Lim', position:'Barangay Kagawad', committee:'Committee on Peace & Order', email:'rlim@brgy.gov.ph', phone:'09211234571', term:'2023–2025' },
  { id:6, name:'Josefina B. Garcia', position:'SK Chairperson', committee:'—', email:'jgarcia@brgy.gov.ph', phone:'09221234572', term:'2023–2026' },
  { id:7, name:'Carmen R. Flores', position:'Barangay Secretary', committee:'—', email:'cflores@brgy.gov.ph', phone:'09231234573', term:'2023–2025' },
  { id:8, name:'Eduardo C. Mendoza', position:'Barangay Treasurer', committee:'—', email:'emendoza@brgy.gov.ph', phone:'09241234574', term:'2023–2025' },
]

export function UserOfficials() {
  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>Barangay Officials</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Your elected and appointed barangay officials for 2023–2025.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
        {OFFICIALS_DATA.map(o => {
          const initials = o.name.split(' ').slice(0,2).map(n=>n[0]).join('')
          const isCaptain = o.position.toLowerCase().includes('captain')
          return (
            <div key={o.id} style={{ background: C.white, border: `1px solid ${isCaptain ? '#93c5fd' : C.border}`, borderRadius: '14px', padding: '18px', display: 'flex', gap: '14px', boxShadow: isCaptain ? '0 2px 12px rgba(30,58,138,0.1)' : '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: isCaptain ? C.blue : C.blueLt, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700, color: isCaptain ? '#fff' : C.blue, flexShrink: 0 }}>{initials}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: C.text, marginBottom: '2px' }}>{o.name}</div>
                <div style={{ fontSize: '12.5px', color: isCaptain ? C.blue : C.sub, fontWeight: isCaptain ? 600 : 400, marginBottom: '6px' }}>{o.position}</div>
                {o.committee !== '—' && <div style={{ fontSize: '11.5px', color: C.sub, marginBottom: '6px' }}>{o.committee}</div>}
                <div style={{ display: 'flex', gap: '10px', fontSize: '12px', color: C.sub }}>
                  <a href={`mailto:${o.email}`} style={{ color: C.blue, textDecoration: 'none' }}>✉ {o.email}</a>
                </div>
                <div style={{ fontSize: '12px', color: C.sub, marginTop: '2px' }}>📞 {o.phone} · Term: {o.term}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── NOTIFICATIONS ───────────────────────────────────────────────────────────
const NOTIFS_DATA = [
  { id:1, type:'success', icon:'✓', title:'Barangay Clearance Ready', msg:'Your document is ready for pickup at the Barangay Hall. Please bring 1 valid ID.', time:'1 hour ago', read:false },
  { id:2, type:'info',    icon:'📅', title:'New Event: Free Medical Mission', msg:'A free medical and dental mission is scheduled on December 20 at the Covered Court.', time:'3 hours ago', read:false },
  { id:3, type:'purple',  icon:'💬', title:'Complaint Resolved', msg:'Your complaint about the broken street light (Ref #00002) has been marked as resolved.', time:'1 day ago', read:false },
  { id:4, type:'amber',   icon:'⏳', title:'Request Processing', msg:'Your Certificate of Residency request is now being processed by the barangay staff.', time:'2 days ago', read:true },
  { id:5, type:'info',    icon:'📢', title:'Barangay Assembly Reminder', msg:'The Q4 Barangay Assembly is on December 15 at 8:00 AM at the Barangay Hall.', time:'3 days ago', read:true },
  { id:6, type:'success', icon:'✓', title:'Registration Complete', msg:'Your resident account has been verified and activated. Welcome to Barangay Block Chain!', time:'1 week ago', read:true },
]

const NTYPE = { success: { border:'#bbf7d0', bg:'#f0fdf4', icon:'#166534' }, info: { border:'#bfdbfe', bg:'#eff6ff', icon:'#1e40af' }, purple: { border:'#ddd6fe', bg:'#f5f3ff', icon:'#5b21b6' }, amber: { border:'#fde68a', bg:'#fffbeb', icon:'#92400e' } }

export function UserNotifications() {
  const [notifs, setNotifs] = useState(NOTIFS_DATA)
  const markAll = () => setNotifs(n => n.map(x => ({ ...x, read: true })))
  const unread = notifs.filter(n => !n.read).length

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>Notifications</h1>
          <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>{unread > 0 ? `${unread} unread notification${unread > 1 ? 's' : ''}` : 'All caught up!'}</p>
        </div>
        {unread > 0 && <button onClick={markAll} style={{ padding:'7px 14px', borderRadius:'8px', border:`1px solid ${C.border}`, background: C.white, color: C.blue, fontSize:'12.5px', fontWeight:600, cursor:'pointer' }}>Mark all as read</button>}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {notifs.map(n => {
          const t = NTYPE[n.type] ?? NTYPE.info
          return (
            <div key={n.id} onClick={() => setNotifs(p => p.map(x => x.id === n.id ? { ...x, read: true } : x))}
              style={{ background: n.read ? C.white : t.bg, border: `1px solid ${n.read ? C.border : t.border}`, borderRadius: '12px', padding: '14px 18px', display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer', transition: 'all 0.15s' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '9px', background: t.bg, border: `1px solid ${t.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                  <span style={{ fontWeight: n.read ? 500 : 700, color: C.text }}>{n.title}</span>
                  {!n.read && <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#ef4444', flexShrink: 0, display: 'inline-block' }} />}
                </div>
                <p style={{ fontSize: '13px', color: '#374151', margin: '0 0 4px', lineHeight: 1.5 }}>{n.msg}</p>
                <span style={{ fontSize: '11.5px', color: C.sub }}>{n.time}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── PROFILE ─────────────────────────────────────────────────────────────────
export function UserProfile() {
  const [tab, setTab] = useState('info')
  const [form, setForm] = useState({ first_name:'Juan', last_name:'Dela Cruz', email:'juan@gmail.com', phone:'09171234567', address:'Purok 3, Barangay Block Chain, Nantnor', birthdate:'1990-05-15', gender:'Male', purok:'Purok 3' })
  const [pw, setPw] = useState({ current:'', new_pw:'', confirm:'' })
  const [saved, setSaved] = useState(false)
  const f = k => e => setForm(p => ({ ...p, [k]: e.target.value }))
  const fpw = k => e => setPw(p => ({ ...p, [k]: e.target.value }))
  const save = () => { setSaved(true); setTimeout(() => setSaved(false), 2500) }
  const initials = `${form.first_name[0]}${form.last_name[0]}`
  const inp = { width:'100%', padding:'8px 12px', borderRadius:'8px', border:`1px solid ${C.border}`, fontSize:'13px', outline:'none', boxSizing:'border-box', fontFamily:'Inter,sans-serif' }
  const lbl = { display:'block', fontSize:'12.5px', fontWeight:600, color:C.text, marginBottom:'5px' }

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>My Profile</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Manage your account information and security settings.</p>
      </div>

      {/* Avatar card */}
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', marginBottom: '18px', display: 'flex', alignItems: 'center', gap: '18px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <div style={{ width: '68px', height: '68px', borderRadius: '16px', background: C.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 800, color: '#fff', flexShrink: 0 }}>{initials}</div>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: C.text }}>{form.first_name} {form.last_name}</div>
          <div style={{ fontSize: '13px', color: C.sub, marginTop: '2px' }}>Resident · {form.purok} · {form.email}</div>
          <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 10px', borderRadius: '10px', background: '#dcfce7', color: '#166534', marginTop: '6px', display: 'inline-block' }}>✓ Verified Resident</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '2px', background: C.bg, borderRadius: '10px', padding: '3px', marginBottom: '18px', width: 'fit-content' }}>
        {[['info','Personal Info'],['security','Security']].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ padding:'7px 18px', borderRadius:'8px', border:'none', background: tab===k ? C.white : 'transparent', color: tab===k ? C.text : C.sub, fontWeight: tab===k ? 600 : 400, fontSize:'13px', cursor:'pointer', boxShadow: tab===k ? '0 1px 4px rgba(0,0,0,0.06)' : 'none', transition:'all 0.15s' }}>{l}</button>
        ))}
      </div>

      {tab === 'info' && (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          {saved && <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:'8px', padding:'10px 14px', marginBottom:'16px', fontSize:'13px', color:'#166534', fontWeight:600 }}>✓ Profile updated successfully.</div>}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div><label style={lbl}>First Name</label><input value={form.first_name} onChange={f('first_name')} style={inp} /></div>
            <div><label style={lbl}>Last Name</label><input value={form.last_name} onChange={f('last_name')} style={inp} /></div>
            <div><label style={lbl}>Email Address</label><input value={form.email} onChange={f('email')} type="email" style={inp} /></div>
            <div><label style={lbl}>Phone Number</label><input value={form.phone} onChange={f('phone')} style={inp} /></div>
            <div><label style={lbl}>Birthdate</label><input value={form.birthdate} onChange={f('birthdate')} type="date" style={inp} /></div>
            <div><label style={lbl}>Gender</label>
              <select value={form.gender} onChange={f('gender')} style={{ ...inp, cursor:'pointer' }}>
                {['Male','Female','Prefer not to say'].map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div><label style={lbl}>Purok</label>
              <select value={form.purok} onChange={f('purok')} style={{ ...inp, cursor:'pointer' }}>
                {['Purok 1','Purok 2','Purok 3','Purok 4','Purok 5','Purok 6','Purok 7','Purok 8'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div style={{ marginTop: '14px' }}>
            <label style={lbl}>Full Address</label>
            <textarea value={form.address} onChange={f('address')} rows={2} style={{ ...inp, resize:'none' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
            <button onClick={save} style={{ padding:'8px 20px', borderRadius:'8px', border:'none', background: C.blue, color:'#fff', fontSize:'13.5px', fontWeight:600, cursor:'pointer' }}>Save Changes</button>
          </div>
        </div>
      )}

      {tab === 'security' && (
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', maxWidth: '420px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: 700, color: C.text, margin: '0 0 16px' }}>Change Password</h3>
          <div style={{ marginBottom: '12px' }}><label style={lbl}>Current Password</label><input value={pw.current} onChange={fpw('current')} type="password" style={inp} /></div>
          <div style={{ marginBottom: '12px' }}><label style={lbl}>New Password</label><input value={pw.new_pw} onChange={fpw('new_pw')} type="password" placeholder="Min. 8 characters" style={inp} /></div>
          <div style={{ marginBottom: '16px' }}><label style={lbl}>Confirm New Password</label><input value={pw.confirm} onChange={fpw('confirm')} type="password" style={inp} /></div>
          {pw.new_pw && pw.confirm && pw.new_pw !== pw.confirm && <p style={{ fontSize:'12px', color:'#ef4444', margin:'-8px 0 12px' }}>Passwords do not match.</p>}
          <button onClick={() => { if (pw.new_pw === pw.confirm && pw.new_pw.length >= 8) { setPw({current:'',new_pw:'',confirm:''}); save() }}} style={{ padding:'8px 20px', borderRadius:'8px', border:'none', background: C.blue, color:'#fff', fontSize:'13.5px', fontWeight:600, cursor:'pointer' }}>
            Update Password
          </button>
        </div>
      )}
    </div>
  )
}

export default UserEvents