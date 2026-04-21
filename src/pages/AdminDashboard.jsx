import { useState } from 'react'
import { useLocation } from 'react-router-dom' // Dinagdag ito para gumana ang pathname
import AdminSidebar from '../components/admin/AdminSidebar'
import AdminNavbar  from '../components/admin/AdminNavbar'
import LedgerBar    from '../components/common/LedgerBar'
import Decorative   from '../components/common/Decorative'
import RequestCard  from '../components/admin/RequestCard'

// Sub-pages
import Projects    from './admin/Projects'
import Events      from './admin/Events'
import Officials   from './admin/Officials'
import Documents   from './admin/Documents'
import DocRequests from './admin/DocRequests'
import Complaints  from './admin/Complaints'
import Users       from './admin/Users'
import Settings    from './admin/Settings'

// ─── Stat card ───────────────────────────────────────────────────────────────
function StatCard({ label, value, sub, icon, color, trend }) {
  return (
    <div style={{
      background: '#fff',
      border: '1px solid #e5eaf3',
      borderRadius: '14px',
      padding: '22px 24px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      transition: 'box-shadow 0.2s, transform 0.2s',
      cursor: 'default',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(30,58,138,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)' }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{
          width: '44px', height: '44px',
          background: color + '18',
          borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color,
        }}>
          {icon}
        </div>
        {trend !== undefined && (
          <span style={{
            fontSize: '11.5px', fontWeight: 600,
            color: trend >= 0 ? '#16a34a' : '#dc2626',
            background: trend >= 0 ? '#dcfce7' : '#fee2e2',
            padding: '3px 8px', borderRadius: '20px',
          }}>
            {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div>
        <div style={{ fontSize: '28px', fontWeight: 800, color: '#111827', lineHeight: 1 }}>{value}</div>
        <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>{label}</div>
        {sub && <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '2px' }}>{sub}</div>}
      </div>
    </div>
  )
}

// ─── Mini bar chart ───────────────────────────────────────────────────────────
function MiniBarChart({ data, color = '#3b82f6' }) {
  const max = Math.max(...data.map(d => d.value))
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px', height: '60px' }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <div style={{
            width: '100%',
            height: `${(d.value / max) * 52}px`,
            background: color,
            borderRadius: '4px 4px 0 0',
            opacity: i === data.length - 1 ? 1 : 0.45,
            transition: 'opacity 0.2s',
          }} />
          <span style={{ fontSize: '10px', color: '#9ca3af', whiteSpace: 'nowrap' }}>{d.label}</span>
        </div>
      ))}
    </div>
  )
}

// ─── Section header ───────────────────────────────────────────────────────────
function SectionHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '14px' }}>
      <div>
        <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#111827', margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: '12.5px', color: '#6b7280', margin: '2px 0 0' }}>{subtitle}</p>}
      </div>
      {action && (
        <a href="#" style={{
          fontSize: '12.5px', fontWeight: 600, color: '#1e3a8a',
          textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px',
        }}>
          {action}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </a>
      )}
    </div>
  )
}

// ─── Project row ──────────────────────────────────────────────────────────────
function ProjectRow({ title, status, budget, progress, location }) {
  const STATUS = {
    ongoing:   { bg: '#dbeafe', color: '#1e40af' },
    completed: { bg: '#dcfce7', color: '#166534' },
    planned:   { bg: '#fef9c3', color: '#a16207' },
    cancelled: { bg: '#f3f4f6', color: '#6b7280' },
  }
  const s = STATUS[status] ?? STATUS.planned

  return (
    <div style={{
      padding: '12px 16px', borderRadius: '10px',
      background: '#fff', border: '1px solid #e5eaf3',
      display: 'flex', alignItems: 'center', gap: '16px',
    }}>
      <div style={{
        width: '36px', height: '36px', background: '#eff6ff',
        borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
        <div style={{ fontSize: '11.5px', color: '#9ca3af', marginTop: '1px' }}>{location}</div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#374151' }}>₱{budget}</div>
        <div style={{ fontSize: '11px', color: '#9ca3af' }}>Budget</div>
      </div>
      <div style={{ width: '80px', flexShrink: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
          <span style={{ fontSize: '10.5px', color: '#9ca3af' }}>Progress</span>
          <span style={{ fontSize: '10.5px', fontWeight: 600, color: '#374151' }}>{progress}%</span>
        </div>
        <div style={{ height: '5px', background: '#e5eaf3', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${progress}%`,
            background: progress >= 80 ? '#22c55e' : progress >= 40 ? '#3b82f6' : '#f59e0b',
            borderRadius: '3px', transition: 'width 0.4s',
          }} />
        </div>
      </div>
      <span style={{
        fontSize: '11px', fontWeight: 600,
        padding: '3px 10px', borderRadius: '20px',
        background: s.bg, color: s.color,
        flexShrink: 0, textTransform: 'capitalize',
      }}>
        {status}
      </span>
    </div>
  )
}

// ─── Official card ────────────────────────────────────────────────────────────
function OfficialCard({ name, position, status }) {
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('')
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '10px',
      padding: '10px 14px', borderRadius: '10px',
      background: '#fff', border: '1px solid #e5eaf3',
    }}>
      <div style={{
        width: '34px', height: '34px',
        background: '#1e3a8a', borderRadius: '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '12px', fontWeight: 700, color: '#fff', flexShrink: 0,
      }}>
        {initials}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#111827', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</div>
        <div style={{ fontSize: '11.5px', color: '#6b7280' }}>{position}</div>
      </div>
      <div style={{
        width: '8px', height: '8px', borderRadius: '50%',
        background: status === 'active' ? '#22c55e' : '#d1d5db',
        flexShrink: 0,
      }} />
    </div>
  )
}

// ─── Activity item ────────────────────────────────────────────────────────────
function ActivityItem({ msg, time, type }) {
  const TYPE_COLOR = { create: '#22c55e', update: '#3b82f6', delete: '#ef4444', resolve: '#8b5cf6' }
  return (
    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '8px 0', borderBottom: '1px solid #f3f6fb' }}>
      <div style={{
        width: '7px', height: '7px', borderRadius: '50%',
        background: TYPE_COLOR[type] ?? '#9ca3af',
        marginTop: '5px', flexShrink: 0,
      }} />
      <div>
        <p style={{ fontSize: '12.5px', color: '#374151', margin: 0, lineHeight: 1.5 }}>{msg}</p>
        <p style={{ fontSize: '11px', color: '#9ca3af', margin: '2px 0 0' }}>{time}</p>
      </div>
    </div>
  )
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [collapsed, setCollapsed] = useState(false)
  const { pathname } = useLocation()

  // 1. DATA DEFINITIONS (Lahat ng original data mo)
  const PROJECTS = [
    { title: 'Road Concreting — Purok 3 to 5', status: 'ongoing',   budget: '2.5M', progress: 48, location: 'Purok 3–5' },
    { title: 'Solar Street Lighting Program',  status: 'completed', budget: '960K', progress: 100,location: 'Main Road' },
    { title: 'Health Center Expansion',        status: 'ongoing',   budget: '3.2M', progress: 25, location: 'Purok 1' },
    { title: 'Covered Basketball Court',       status: 'planned',   budget: '1.8M', progress: 0,  location: 'Barangay Center' },
    { title: 'Drainage Improvement Phase 2',   status: 'planned',   budget: '1.1M', progress: 0,  location: 'Purok 6–8' },
  ]

  const OFFICIALS = [
    { name: 'Ricardo M. Santos',   position: 'Barangay Captain',   status: 'active' },
    { name: 'Maria L. Reyes',      position: 'Kagawad – Health',    status: 'active' },
    { name: 'Jose P. Cruz',        position: 'Kagawad – Infra',     status: 'active' },
    { name: 'Ana G. Dela Cruz',    position: 'Kagawad – Education', status: 'active' },
    { name: 'Roberto T. Lim',      position: 'Kagawad – Peace',     status: 'active' },
    { name: 'Josefina B. Garcia',  position: 'SK Chairperson',      status: 'active' },
  ]

  const REQUESTS = [
    { type: 'Barangay Clearance',     name: 'Juan Dela Cruz',     detail: 'For employment purposes',   status: 'pending',    time: '2m ago' },
    { type: 'Certificate of Indigency', name: 'Maria Santos',     detail: 'Scholarship application',   status: 'processing', time: '14m ago' },
    { type: 'Complaint #042',          name: 'Pedro Reyes',       detail: 'Noise disturbance, Purok 4', status: 'resolved',   time: '1h ago' },
    { type: 'Business Permit',         name: 'Ana Rodriguez',     detail: 'Sari-sari store renewal',    status: 'approved',   time: '2h ago' },
    { type: 'Certificate of Residency',name: 'Carlos Mendoza',    detail: 'Bank account opening',       status: 'pending',    time: '3h ago' },
  ]

  const ACTIVITY = [
    { msg: 'Admin approved Business Permit for Ana Rodriguez', time: '2h ago',  type: 'resolve' },
    { msg: 'New complaint filed by Pedro Reyes — Noise, Purok 4', time: '3h ago', type: 'create' },
    { msg: 'Project budget updated: Health Center Expansion', time: '5h ago',  type: 'update' },
    { msg: 'Josefina Garcia added as SK Chairperson',          time: '1d ago',  type: 'create' },
    { msg: 'Document uploaded: Ordinance No. 2024-08',         time: '1d ago',  type: 'create' },
    { msg: 'Road Concreting project status changed to Ongoing', time: '2d ago', type: 'update' },
  ]

  const CHART_DATA = [
    { label: 'Aug', value: 8 }, { label: 'Sep', value: 14 }, { label: 'Oct', value: 11 },
    { label: 'Nov', value: 19 }, { label: 'Dec', value: 24 },
  ]

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return 'Good morning'
    if (h < 18) return 'Good afternoon'
    return 'Good evening'
  })()

  // 2. PAGE MAPPING
  const PAGE_MAP = {
    '/admin/projects':   <Projects />,
    '/admin/events':     <Events />,
    '/admin/officials':  <Officials />,
    '/admin/documents':  <Documents />,
    '/admin/requests':   <DocRequests />,
    '/admin/complaints': <Complaints />,
    '/admin/users':      <Users />,
    '/admin/settings':   <Settings />,
  }

  // 3. DASHBOARD HOME VIEW (Yung original main view mo)
  const DashboardHome = () => (
    <>
      <div style={{ marginBottom: '22px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 800, color: '#111827', margin: '0 0 4px' }}>
          {greeting}, Admin 👋
        </h1>
        <p style={{ fontSize: '13.5px', color: '#6b7280', margin: 0 }}>
          Here's what's happening in the barangay today.
        </p>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <LedgerBar stats={[
          { label: 'Total Projects',   value: 24, color: '#1e3a8a' },
          { label: 'Active Officials', value: 8,  color: '#1e3a8a' },
          { label: 'Pending Requests', value: 12, color: '#f59e0b' },
          { label: 'Open Complaints',  value: 5,  color: '#ef4444' },
          { label: 'Documents',        value: 38, color: '#1e3a8a' },
          { label: 'Residents',        value: 1284, color: '#22c55e' },
        ]} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <StatCard label="Total Projects" value={24} sub="5 ongoing" trend={12} color="#3b82f6" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>} />
        <StatCard label="Pending Requests" value={12} sub="3 urgent" trend={-8} color="#f59e0b" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89"/></svg>} />
        <StatCard label="Open Complaints" value={5} sub="2 this week" trend={-20} color="#ef4444" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>} />
        <StatCard label="Registered Residents" value="1,284" sub="+18 this month" trend={3} color="#22c55e" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '20px', marginBottom: '20px' }}>
        <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <SectionHeader title="Barangay Projects" subtitle="Latest infrastructure and social programs" action="View all" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {PROJECTS.map((p, i) => <ProjectRow key={i} {...p} />)}
          </div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <SectionHeader title="Recent Activity" action="View all" />
          {ACTIVITY.map((a, i) => <ActivityItem key={i} {...a} />)}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 260px 220px', gap: '20px' }}>
        <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <SectionHeader title="Recent Requests & Complaints" action="Manage" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {REQUESTS.map((r, i) => <RequestCard key={i} {...r} />)}
          </div>
        </div>
        <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <SectionHeader title="Officials" action="Manage" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {OFFICIALS.map((o, i) => <OfficialCard key={i} {...o} />)}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <SectionHeader title="Requests / Month" />
            <MiniBarChart data={CHART_DATA} color="#1e3a8a" />
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5eaf3', borderRadius: '14px', padding: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontSize: '13.5px', fontWeight: 700, color: '#111827', margin: '0 0 12px' }}>Quick Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {['Add Project', 'Process Request', 'Post Announcement', 'Upload Document'].map((label, i) => (
                <a key={i} href="#" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px', borderRadius: '8px', fontSize: '12.5px', fontWeight: 500, color: '#1e3a8a', textDecoration: 'none', background: '#f8faff', border: '1px solid #e5eaf3' }}>
                  {label} <span>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#eef3fb', fontFamily: 'Inter, sans-serif', position: 'relative' }}>
      <Decorative />
      <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(v => !v)} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative', zIndex: 1 }}>
        <AdminNavbar collapsed={collapsed} />
        <main style={{ flex: 1, padding: '28px', overflowY: 'auto' }}>
          {/* Dito papasok ang routing logic */}
          {PAGE_MAP[pathname] ?? <DashboardHome />}
        </main>
      </div>
    </div>
  )
}