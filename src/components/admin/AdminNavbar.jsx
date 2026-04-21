import { useState } from 'react'

export default function AdminNavbar({ collapsed }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <header style={{
      height: '64px',
      background: '#fff',
      borderBottom: '1px solid #e5eaf3',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      flexShrink: 0,
      boxShadow: '0 1px 4px rgba(30,58,138,0.06)',
      position: 'sticky',
      top: 0,
      zIndex: 9,
    }}>
      {/* Left: breadcrumb / page title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{
          fontSize: '13px',
          color: '#6b7280',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <span>Admin</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
          <span style={{ color: '#1e3a8a', fontWeight: 600 }}>Dashboard</span>
        </div>
      </div>

      {/* Right: search + notif + profile */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: '#f3f6fb', borderRadius: '8px',
          padding: '7px 14px', border: '1px solid #e5eaf3',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input placeholder="Search…" style={{
            border: 'none', background: 'transparent', outline: 'none',
            fontSize: '13px', color: '#374151', width: '160px',
            fontFamily: 'Inter, sans-serif',
          }} />
        </div>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => { setNotifOpen(v => !v); setProfileOpen(false) }}
            style={{
              width: '36px', height: '36px',
              background: '#f3f6fb', border: '1px solid #e5eaf3',
              borderRadius: '8px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            {/* badge */}
            <span style={{
              position: 'absolute', top: '6px', right: '6px',
              width: '8px', height: '8px', background: '#ef4444',
              borderRadius: '50%', border: '2px solid #fff',
            }} />
          </button>
          {notifOpen && (
            <>
              <div onClick={() => setNotifOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10 }} />
              <div style={{
                position: 'absolute', top: '44px', right: 0,
                width: '280px', background: '#fff',
                border: '1px solid #e5eaf3', borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                zIndex: 20, overflow: 'hidden',
              }}>
                <div style={{ padding: '14px 16px', borderBottom: '1px solid #f3f6fb' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#111827' }}>Notifications</span>
                </div>
                {[
                  { msg: 'New document request from Juan Dela Cruz', time: '2m ago', dot: '#3b82f6' },
                  { msg: 'Complaint #042 marked as resolved', time: '1h ago', dot: '#22c55e' },
                  { msg: 'Project budget updated by Admin', time: '3h ago', dot: '#f59e0b' },
                ].map((n, i) => (
                  <div key={i} style={{
                    padding: '12px 16px', display: 'flex', gap: '10px', alignItems: 'flex-start',
                    borderBottom: i < 2 ? '1px solid #f3f6fb' : 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: n.dot, marginTop: '5px', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: '12.5px', color: '#374151', lineHeight: 1.5 }}>{n.msg}</p>
                      <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '2px' }}>{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div style={{ position: 'relative' }}>
          <button onClick={() => { setProfileOpen(v => !v); setNotifOpen(false) }}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: '#f3f6fb', border: '1px solid #e5eaf3',
              borderRadius: '8px', padding: '5px 10px 5px 5px',
              cursor: 'pointer',
            }}>
            <div style={{
              width: '28px', height: '28px',
              background: '#1e3a8a', borderRadius: '6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>A</span>
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#374151' }}>Admin</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
          {profileOpen && (
            <>
              <div onClick={() => setProfileOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 10 }} />
              <div style={{
                position: 'absolute', top: '44px', right: 0,
                width: '200px', background: '#fff',
                border: '1px solid #e5eaf3', borderRadius: '12px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                zIndex: 20, overflow: 'hidden',
              }}>
                {[
                  { label: 'My Profile', icon: '👤' },
                  { label: 'Settings',   icon: '⚙️' },
                ].map((item, i) => (
                  <div key={i} style={{
                    padding: '11px 16px', fontSize: '13.5px', color: '#374151',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                    borderBottom: i === 0 ? '1px solid #f3f6fb' : 'none',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: '14px' }}>{item.icon}</span>{item.label}
                  </div>
                ))}
                <div style={{ borderTop: '1px solid #f3f6fb' }}>
                  <div style={{
                    padding: '11px 16px', fontSize: '13.5px', color: '#ef4444',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fef2f2'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                      <polyline points="16 17 21 12 16 7"/>
                      <line x1="21" y1="12" x2="9" y2="12"/>
                    </svg>
                    Log Out
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

      </div>
    </header>
  )
}