const C = { blue:'#1e3a8a', blueLt:'#eff6ff', border:'#e5eaf3', bg:'#eef3fb', white:'#ffffff', text:'#111827', sub:'#6b7280', green:'#16a34a', greenLt:'#dcfce7', amber:'#d97706', amberLt:'#fef9c3', red:'#dc2626', redLt:'#fee2e2' }

function StatCard({ icon, label, value, sub, color, bgColor }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div style={{ width: '42px', height: '42px', borderRadius: '11px', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '26px', fontWeight: 800, color: C.text, lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '12.5px', color: C.sub, marginTop: '3px' }}>{label}</div>
        {sub && <div style={{ fontSize: '11px', color, marginTop: '2px', fontWeight: 600 }}>{sub}</div>}
      </div>
    </div>
  )
}

function QuickAction({ icon, label, desc, color, bgColor, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: C.white, border: `2px solid ${C.border}`,
      borderRadius: '14px', padding: '18px', textAlign: 'left',
      cursor: 'pointer', transition: 'all 0.15s', display: 'flex', flexDirection: 'column', gap: '10px',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = '0 4px 12px rgba(30,58,138,0.1)' }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>{icon}</div>
      <div>
        <div style={{ fontSize: '13.5px', fontWeight: 700, color: C.text }}>{label}</div>
        <div style={{ fontSize: '12px', color: C.sub, marginTop: '2px' }}>{desc}</div>
      </div>
    </button>
  )
}

function ActivityItem({ icon, msg, time, color }) {
  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '10px 0', borderBottom: `1px solid ${C.border}` }}>
      <div style={{ width: '30px', height: '30px', borderRadius: '8px', background: color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0 }}>{icon}</div>
      <div style={{ flex: 1 }}>
        <p style={{ fontSize: '13px', color: C.text, margin: 0, lineHeight: 1.5 }}>{msg}</p>
        <p style={{ fontSize: '11px', color: C.sub, margin: '2px 0 0' }}>{time}</p>
      </div>
    </div>
  )
}

export default function UserOverview() {
  const announcements = [
    { title: 'Water Service Interruption', date: 'Dec 12', type: 'urgent', desc: 'Water will be off 8AM–5PM for maintenance.' },
    { title: 'Barangay Assembly Q4',        date: 'Dec 15', type: 'event',  desc: 'All residents are encouraged to attend.' },
    { title: 'Free Medical Mission',         date: 'Dec 20', type: 'event',  desc: 'Free check-up at the Covered Court 7AM.' },
  ]

  return (
    <div>
      {/* Greeting */}
      <div style={{ marginBottom: '22px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, color: C.text, margin: '0 0 4px' }}>Good morning, Juan! 👋</h1>
        <p style={{ fontSize: '13.5px', color: C.sub, margin: 0 }}>Welcome to your Barangay Block Chain resident portal.</p>
      </div>

      {/* Ledger / stat bar */}
      <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 24px', display: 'flex', alignItems: 'center', gap: '0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', marginBottom: '20px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingRight: '24px', borderRight: `1px solid ${C.border}`, marginRight: '24px' }}>
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
          <span style={{ fontSize: '14px', fontWeight: 700, color: C.text }}>My Blockchain</span>
        </div>
        {[
          { label: 'My Requests',   value: 3,  color: C.blue },
          { label: 'My Complaints', value: 2,  color: '#d97706' },
          { label: 'Notifications', value: 3,  color: '#7c3aed' },
          { label: 'Active Projects', value: 5, color: C.green },
        ].map((s, i, arr) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ textAlign: 'center', minWidth: '64px' }}>
              <div style={{ fontSize: '22px', fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: '11px', color: C.sub, marginTop: '2px' }}>{s.label}</div>
            </div>
            {i < arr.length - 1 && <div style={{ width: '1px', height: '30px', background: C.border }} />}
          </div>
        ))}
      </div>

      {/* Stat cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '22px' }}>
        <StatCard label="Pending Requests"    value={2} sub="1 ready for pickup" color={C.amber}  bgColor={C.amberLt}  icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>} />
        <StatCard label="Open Complaints"     value={1} sub="Response pending"   color={C.red}    bgColor={C.redLt}    icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>} />
        <StatCard label="Upcoming Events"     value={3} sub="Next: Dec 15"       color={C.blue}   bgColor={C.blueLt}   icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
        <StatCard label="Documents Available" value={38} sub="Public downloads"  color={C.green}  bgColor={C.greenLt}  icon={<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>} />
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '18px', marginBottom: '18px' }}>

        {/* Quick actions */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: C.text, margin: '0 0 16px' }}>Quick Actions</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            <QuickAction label="Request Document" desc="Clearance, certificates" color={C.blue} bgColor={C.blueLt} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>} />
            <QuickAction label="File a Complaint" desc="Report a concern" color={C.red} bgColor={C.redLt} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>} />
            <QuickAction label="View Projects"    desc="Track barangay work" color={C.green} bgColor={C.greenLt} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>} />
            <QuickAction label="View Events"      desc="Upcoming activities" color={C.amber} bgColor={C.amberLt} icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
            <QuickAction label="Meet Officials"   desc="Contacts & profiles" color="#0e7490" bgColor="#cffafe" icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>} />
          </div>
        </div>

        {/* Announcements */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: C.text, margin: '0 0 14px' }}>📢 Announcements</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {announcements.map((a, i) => (
              <div key={i} style={{ padding: '12px 14px', borderRadius: '10px', background: a.type === 'urgent' ? '#fff7ed' : C.bg, border: `1px solid ${a.type === 'urgent' ? '#fed7aa' : C.border}` }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span style={{ fontSize: '12.5px', fontWeight: 700, color: a.type === 'urgent' ? '#c2410c' : C.text }}>{a.title}</span>
                  <span style={{ fontSize: '10.5px', color: C.sub, background: C.white, padding: '1px 7px', borderRadius: '10px', border: `1px solid ${C.border}` }}>{a.date}</span>
                </div>
                <p style={{ fontSize: '12px', color: C.sub, margin: 0, lineHeight: 1.5 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row: Recent activity + request status */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '18px' }}>

        {/* Recent activity */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: C.text, margin: '0 0 4px' }}>Recent Activity</h2>
          <ActivityItem color={C.green}  msg="Your Barangay Clearance is ready for pickup at the Hall" time="1 hour ago" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>} />
          <ActivityItem color={C.blue}   msg="New event announced: Free Medical & Dental Mission Dec 20" time="3 hours ago" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
          <ActivityItem color="#7c3aed" msg="Complaint #00001 has been resolved by the barangay" time="1 day ago" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>} />
          <ActivityItem color={C.amber}  msg="Document request for Certificate of Residency is processing" time="2 days ago" icon={<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>} />
        </div>

        {/* My request tracker */}
        <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: C.text, margin: '0 0 14px' }}>My Request Tracker</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { ref: '#00001', doc: 'Barangay Clearance',       status: 'approved',   date: 'Dec 12' },
              { ref: '#00002', doc: 'Certificate of Residency', status: 'processing', date: 'Dec 13' },
              { ref: '#00003', doc: 'Certificate of Indigency', status: 'pending',    date: 'Dec 14' },
            ].map((r, i) => {
              const sMap = { approved: { bg: '#dcfce7', color: '#166534', label: '✓ Ready' }, processing: { bg: '#dbeafe', color: '#1e40af', label: '⟳ Processing' }, pending: { bg: '#fef9c3', color: '#a16207', label: '⏳ Pending' } }
              const s = sMap[r.status]
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '9px', background: C.bg, border: `1px solid ${C.border}` }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: C.text }}>{r.doc}</div>
                    <div style={{ fontSize: '11px', color: C.sub }}>Ref {r.ref} · Filed {r.date}</div>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 700, padding: '3px 10px', borderRadius: '20px', background: s.bg, color: s.color, whiteSpace: 'nowrap' }}>{s.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}