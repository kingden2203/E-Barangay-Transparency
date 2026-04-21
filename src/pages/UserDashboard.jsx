import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserOverview    from './user/UserOverview'
import UserProjects    from './user/UserProjects'
import UserRequests    from './user/UserRequests'
import UserComplaints  from './user/UserComplaints'
import UserProfile     from './user/UserProfile'

const C = {
  blue:    '#1e3a8a',
  blueDk:  '#172554',
  blueMid: '#3b82f6',
  bg:      '#f8fafc',
  white:   '#ffffff',
  border:  '#e2e8f0',
  text:    '#0f172a',
  sub:     '#64748b',
}

const NAV = [
  { key: 'overview', label: 'Overview', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg> },
  { key: 'projects', label: 'Projects', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg> },
  { key: 'events', label: 'Events & Notices', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
  { key: 'documents', label: 'Documents', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
  { key: 'requests', label: 'My Requests', badge: 2, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg> },
  { key: 'complaints', label: 'My Complaints', badge: 1, icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> },
]

export default function UserDashboard() {
  const [active, setActive] = useState('overview')
  const navigate = useNavigate();

  const user = { name: 'Juan Dela Cruz', address: 'Purok 3, Barangay Block Chain' }
  const initials = user.name.split(' ').slice(0,2).map(n=>n[0]).join('')

  const NavItem = ({ item }) => {
    const isActive = active === item.key
    return (
      <button onClick={() => setActive(item.key)} style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        padding: '12px 16px', borderRadius: '12px', border: 'none',
        background: isActive ? 'rgba(255,255,255,0.12)' : 'transparent',
        color: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
        fontWeight: isActive ? 600 : 500, fontSize: '14px',
        cursor: 'pointer', width: '100%', textAlign: 'left',
        transition: 'all 0.2s ease', position: 'relative'
      }}>
        <span style={{ flexShrink: 0, opacity: isActive ? 1 : 0.7, display: 'flex' }}>{item.icon}</span>
        <span style={{ flex: 1 }}>{item.label}</span>
        {item.badge > 0 && (
          <span style={{ fontSize: '10px', fontWeight: 800, padding: '2px 8px', background: '#ef4444', color: '#fff', borderRadius: '10px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            {item.badge}
          </span>
        )}
      </button>
    )
  }

  const Sidebar = () => (
    <aside style={{
      width: '260px', height: '100vh',
      background: `linear-gradient(180deg, ${C.blue} 0%, ${C.blueDk} 100%)`,
      display: 'flex', flexDirection: 'column',
      position: 'fixed', left: 0, top: 0, zIndex: 100,
      boxShadow: '4px 0 20px rgba(0,0,0,0.05)', overflow: 'hidden'
    }}>
      {/* Branding */}
      <div style={{ padding: '28px 24px', display: 'flex', alignItems: 'center', gap: '14px', borderBottom: '1px solid rgba(255,255,255,0.06)', flexShrink: 0 }}>
        <div style={{ width: '42px', height: '42px', background: 'rgba(255,255,255,0.12)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.2)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '15px', fontWeight: 800, color: '#fff', letterSpacing: '0.5px' }}>BARANGAY</div>
          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>BLOCK CHAIN</div>
        </div>
      </div>
      
      {/* Nav */}
      <nav style={{ flex: 1, padding: '20px 14px', overflowY: 'auto', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <style>{`nav::-webkit-scrollbar { display: none; }`}</style>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {NAV.slice(0, 4).map(item => <NavItem key={item.key} item={item} />)}
          <div style={{ margin: '16px 12px', height: '1px', background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ fontSize: '10px', fontWeight: 700, color: 'rgba(255,255,255,0.25)', letterSpacing: '1.2px', marginBottom: '16px', paddingLeft: '12px' }}>MY RECORDS</div>
          {NAV.slice(4).map(item => <NavItem key={item.key} item={item} />)}
        </div>
      </nav>

      {/* Footer Actions */}
      <div style={{ padding: '20px', borderTop: '1px solid rgba(255,255,255,0.06)', flexShrink: 0, background: 'rgba(0,0,0,0.1)' }}>
        <button onClick={() => setActive('profile')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', border: 'none', background: active === 'profile' ? 'rgba(255,255,255,0.1)' : 'transparent', color: '#fff', cursor: 'pointer', fontSize: '14px', transition: '0.2s' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          Account Settings
        </button>
        <button onClick={() => navigate('/')} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', border: 'none', background: 'transparent', color: '#f87171', cursor: 'pointer', fontSize: '14px', marginTop: '4px', fontWeight: 600 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
          Sign Out
        </button>
      </div>
    </aside>
  )

  const PAGE_MAP = {
    'overview': <UserOverview />,
    'projects': <UserProjects />,
    'requests': <UserRequests />,
    'complaints': <UserComplaints />,
    'profile': <UserProfile />,
  }

  const currentTitle = [...NAV, { key: 'profile', label: 'Account Profile' }].find(n => n.key === active)?.label ?? 'Dashboard'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: C.bg, fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' }}>
      
      {/* Sidebar Spacing */}
      <div style={{ width: '260px', flexShrink: 0 }}>
        <Sidebar />
      </div>

      {/* Main Container */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        
        {/* Top Header */}
        <header style={{
          height: '72px', background: C.white, borderBottom: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 40px', position: 'sticky', top: 0, zIndex: 90,
          boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ color: C.sub, fontSize: '13px', fontWeight: 500 }}>Resident Portal</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.border} strokeWidth="2.5"><polyline points="9 18 15 12 9 6"/></svg>
            <span style={{ color: C.blue, fontWeight: 700, fontSize: '15px' }}>{currentTitle}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            {/* Minimalist Notif Icon */}
            <button style={{ background: 'none', border: 'none', color: C.sub, cursor: 'pointer', position: 'relative', display: 'flex' }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span style={{ position: 'absolute', top: '0px', right: '0px', width: '9px', height: '9px', background: '#ef4444', borderRadius: '50%', border: '2px solid #fff' }}></span>
            </button>
            
            {/* Mini User Tag */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingLeft: '20px', borderLeft: `1.5px solid ${C.border}` }}>
               <div style={{ textAlign: 'right' }}>
                 <div style={{ fontSize: '13px', fontWeight: 700, color: C.text }}>{user.name}</div>
                 <div style={{ fontSize: '10px', color: C.sub, fontWeight: 500 }}>{user.address}</div>
               </div>
               <div style={{ width: '36px', height: '36px', background: '#f1f5f9', color: C.blue, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 800, border: `1px solid ${C.border}` }}>
                 {initials}
               </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content Body */}
        <main style={{ padding: '40px', maxWidth: '1440px', margin: '0 auto', width: '100%' }}>
          {PAGE_MAP[active] || <UserOverview />}
        </main>
      </div>
    </div>
  )
}