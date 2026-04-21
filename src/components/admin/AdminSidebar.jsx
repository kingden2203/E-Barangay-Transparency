import { Link, useLocation } from 'react-router-dom'

const NAV_ITEMS = [
  {
    section: null,
    items: [
      {
        label: 'Dashboard', to: '/admin', exact: true,
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>,
      },
    ],
  },
  {
    section: 'MENU',
    items: [
      {
        label: 'Projects', to: '/admin/projects',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>,
      },
      {
        label: 'Events', to: '/admin/events',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
      },
      {
        label: 'Officials', to: '/admin/officials',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
      },
      {
        label: 'Documents', to: '/admin/documents',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
      },
    ],
  },
  {
    section: 'REQUESTS',
    items: [
      {
        label: 'Doc Requests', to: '/admin/requests', badge: 12,
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>,
      },
      {
        label: 'Complaints', to: '/admin/complaints', badge: 5,
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
      },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      {
        label: 'Users', to: '/admin/users',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
      },
      {
        label: 'Settings', to: '/admin/settings',
        icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
      },
    ],
  },
]

export default function AdminSidebar({ collapsed, onToggle }) {
  const location = useLocation()

  const isActive = (item) =>
    item.exact
      ? location.pathname === item.to
      : location.pathname === item.to || location.pathname.startsWith(item.to + '/')

  return (
    <aside style={{
      width: collapsed ? '64px' : '240px',
      height: '100vh',
      background: 'linear-gradient(180deg, #1a3478 0%, #1e3a8a 100%)',
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.22s ease',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 20,
      boxShadow: '2px 0 16px rgba(30,58,138,0.18)',
      overflow: 'hidden',
    }}>

      {/* ── Logo ── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'space-between',
        padding: collapsed ? '14px 0' : '14px 14px 14px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
          {/* Shield icon */}
          <div style={{
            width: '36px', height: '36px', flexShrink: 0,
            background: 'rgba(255,255,255,0.14)',
            border: '1.5px solid rgba(255,255,255,0.22)',
            borderRadius: '9px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          {!collapsed && (
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>Barangay</div>
              <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.42)', whiteSpace: 'nowrap' }}>Block Chain</div>
            </div>
          )}
        </div>

        {!collapsed && (
          <button onClick={onToggle} title="Collapse sidebar" style={{
            width: '24px', height: '24px', flexShrink: 0,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            borderRadius: '6px',
            color: 'rgba(255,255,255,0.5)',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.16)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
        )}
      </div>

      {/* Expand toggle when collapsed */}
      {collapsed && (
        <button onClick={onToggle} title="Expand sidebar" style={{
          margin: '8px auto 4px',
          width: '36px', height: '24px',
          background: 'rgba(255,255,255,0.07)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '6px',
          color: 'rgba(255,255,255,0.5)',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      )}

      {/* ── Nav items — NO overflow scroll, tight spacing ── */}
      <nav style={{
        flex: 1,
        padding: collapsed ? '4px 6px' : '4px 8px',
        display: 'flex',
        flexDirection: 'column',
        // NO overflow here — everything must fit in 100vh
        overflow: 'hidden',
      }}>
        {NAV_ITEMS.map((group, gi) => (
          <div key={gi}>
            {/* Section label */}
            {group.section && !collapsed && (
              <div style={{
                fontSize: '9px', fontWeight: 700,
                color: 'rgba(255,255,255,0.28)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '10px 8px 4px',
              }}>
                {group.section}
              </div>
            )}
            {group.section && collapsed && (
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', margin: '6px 4px' }} />
            )}

            {group.items.map((item) => {
              const active = isActive(item)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  title={collapsed ? item.label : undefined}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '9px',
                    padding: collapsed ? '8px 0' : '7px 9px',
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: active ? '#fff' : 'rgba(255,255,255,0.52)',
                    background: active ? 'rgba(255,255,255,0.14)' : 'transparent',
                    fontWeight: active ? 600 : 400,
                    fontSize: '13px',
                    transition: 'background 0.12s, color 0.12s',
                    marginBottom: '1px',
                    borderLeft: !collapsed && active ? '3px solid rgba(255,255,255,0.6)' : '3px solid transparent',
                    position: 'relative',
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                      e.currentTarget.style.color = 'rgba(255,255,255,0.85)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      e.currentTarget.style.background = 'transparent'
                      e.currentTarget.style.color = 'rgba(255,255,255,0.52)'
                    }
                  }}
                >
                  <span style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                    {item.icon}
                  </span>

                  {!collapsed && (
                    <>
                      <span style={{ flex: 1, whiteSpace: 'nowrap' }}>{item.label}</span>
                      {item.badge > 0 && (
                        <span style={{
                          fontSize: '10px', fontWeight: 700,
                          minWidth: '17px', height: '17px', padding: '0 4px',
                          background: item.badge >= 10 ? '#ef4444' : '#f59e0b',
                          color: '#fff', borderRadius: '20px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0,
                        }}>
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}

                  {/* Red dot when collapsed + has badge */}
                  {collapsed && item.badge > 0 && (
                    <span style={{
                      position: 'absolute', top: '6px', right: '8px',
                      width: '6px', height: '6px',
                      background: '#ef4444', borderRadius: '50%',
                      border: '1.5px solid #1e3a8a',
                    }} />
                  )}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* ── User profile — always at bottom ── */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        padding: collapsed ? '10px 0' : '10px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: collapsed ? 'center' : 'flex-start',
        gap: '8px',
        flexShrink: 0,
      }}>
        <div style={{
          width: '32px', height: '32px', flexShrink: 0,
          background: 'rgba(255,255,255,0.16)',
          border: '2px solid rgba(255,255,255,0.22)',
          borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '12px', fontWeight: 700, color: '#fff',
        }}>
          A
        </div>

        {!collapsed && (
          <>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Admin
              </div>
              <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.4)', whiteSpace: 'nowrap' }}>
                Super Admin
              </div>
            </div>
            <button title="Log out" style={{
              background: 'none', border: 'none',
              color: 'rgba(255,255,255,0.35)',
              cursor: 'pointer', padding: '3px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              borderRadius: '5px', flexShrink: 0,
              transition: 'color 0.15s, background 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239,68,68,0.14)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.35)'; e.currentTarget.style.background = 'none' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          </>
        )}
      </div>

    </aside>
  )
}