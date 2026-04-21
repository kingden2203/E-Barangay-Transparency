// ─── UserProjects.jsx ────────────────────────────────────────────────────────
import { useState } from 'react'
const C = { blue:'#1e3a8a', blueLt:'#eff6ff', border:'#e5eaf3', bg:'#eef3fb', white:'#fff', text:'#111827', sub:'#6b7280', green:'#16a34a', greenLt:'#dcfce7', amber:'#d97706', amberLt:'#fef9c3', red:'#dc2626' }

const PROJECTS = [
  { id:1, title:'Road Concreting — Purok 3 to 5', location:'Purok 3–5', status:'ongoing',   budget:2500000, spent:2000000, start:'Aug 1, 2024',  end:'Dec 15, 2024', contractor:'ABC Construction', desc:'Full concreting of main road covering 450 linear meters for all-weather road access.' },
  { id:2, title:'Covered Basketball Court Renovation', location:'Barangay Center', status:'planned', budget:1800000, spent:0, start:'Jan 10, 2025', end:'Apr 30, 2025', contractor:'XYZ Builders', desc:'Renovation of covered court with new flooring, bleachers, and improved lighting.' },
  { id:3, title:'Solar-Powered Street Lighting', location:'Main Road', status:'completed', budget:960000, spent:955000, start:'Mar 1, 2024', end:'Jun 30, 2024', contractor:'SolarTech PH', desc:'Installation of 60 solar-powered LED street lights along the main road.' },
  { id:4, title:'Barangay Health Center Expansion', location:'Purok 1', status:'ongoing', budget:3200000, spent:800000, start:'Sep 1, 2024', end:'Mar 31, 2025', contractor:'HealthBuild Inc.', desc:'Adding dental clinic and additional consultation rooms to the health center.' },
  { id:5, title:'Drainage Improvement Phase 2', location:'Purok 6–8', status:'planned', budget:1100000, spent:0, start:'Feb 1, 2025', end:'Jul 31, 2025', contractor:'TBD', desc:'Improving drainage canals in Purok 6–8 to prevent flooding during rainy season.' },
]

const SB = { ongoing:'#1e40af', completed:'#166534', planned:'#a16207', cancelled:'#6b7280' }
const SBBG = { ongoing:'#dbeafe', completed:'#dcfce7', planned:'#fef9c3', cancelled:'#f3f4f6' }

function fmt(n) { return n >= 1e6 ? `₱${(n/1e6).toFixed(1)}M` : `₱${(n/1e3).toFixed(0)}K` }

export function UserProjects() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [open, setOpen] = useState(null)
  const list = PROJECTS.filter(p => (filter === 'all' || p.status === filter) && p.title.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>Barangay Projects</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: '3px 0 0' }}>Track all infrastructure and community projects funded by your barangay.</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '18px' }}>
        {[['Total', PROJECTS.length, C.blue, C.blueLt], ['Ongoing', PROJECTS.filter(p=>p.status==='ongoing').length, C.amber, C.amberLt], ['Completed', PROJECTS.filter(p=>p.status==='completed').length, C.green, C.greenLt], ['Planned', PROJECTS.filter(p=>p.status==='planned').length, '#7c3aed', '#ede9fe']].map(([l,v,color,bg]) => (
          <div key={l} style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '24px', fontWeight: 800, color }}>{v}</div>
            <div style={{ fontSize: '12px', color: C.sub }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', background: C.white, border: `1px solid ${C.border}`, borderRadius: '8px', padding: '7px 12px', flex: '0 0 200px' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects…" style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', fontFamily: 'Inter,sans-serif' }} />
        </div>
        {['all','ongoing','completed','planned'].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{ padding: '6px 14px', borderRadius: '20px', border: `1px solid ${filter===s ? C.blue : C.border}`, background: filter===s ? C.blue : C.white, color: filter===s ? '#fff' : C.sub, fontSize: '12.5px', fontWeight: 500, cursor: 'pointer' }}>
            {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {list.map(p => {
          const pct = p.budget > 0 ? Math.min(100, Math.round(p.spent/p.budget*100)) : 0
          const isOpen = open === p.id
          return (
            <div key={p.id} style={{ background: C.white, border: `1px solid ${isOpen ? '#93c5fd' : C.border}`, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div style={{ padding: '14px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '14px' }} onClick={() => setOpen(isOpen ? null : p.id)}>
                <div style={{ width: '36px', height: '36px', background: C.blueLt, borderRadius: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.blue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: C.text }}>{p.title}</div>
                  <div style={{ fontSize: '12px', color: C.sub }}>📍 {p.location}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: C.text }}>{fmt(p.budget)}</div>
                    <div style={{ fontSize: '11px', color: C.sub }}>Budget</div>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', background: SBBG[p.status], color: SB[p.status], textTransform: 'capitalize' }}>{p.status}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.sub} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}><polyline points="6 9 12 15 18 9"/></svg>
                </div>
              </div>
              {isOpen && (
                <div style={{ padding: '0 18px 16px', borderTop: `1px solid ${C.border}`, paddingTop: '14px' }}>
                  <p style={{ fontSize: '13.5px', color: '#374151', lineHeight: 1.7, marginBottom: '14px' }}>{p.desc}</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '14px' }}>
                    {[['Budget',fmt(p.budget)],['Spent',fmt(p.spent)],['Start',p.start],['Target End',p.end]].map(([l,v]) => (
                      <div key={l} style={{ background: C.bg, borderRadius: '8px', padding: '8px 12px' }}>
                        <div style={{ fontSize: '10px', fontWeight: 700, color: C.sub, textTransform: 'uppercase', marginBottom: '2px' }}>{l}</div>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: C.text }}>{v}</div>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: C.sub, marginBottom: '5px' }}>
                      <span>Budget utilized</span><span style={{ fontWeight: 700, color: C.text }}>{pct}%</span>
                    </div>
                    <div style={{ height: '7px', background: '#e5eaf3', borderRadius: '4px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: pct >= 80 ? '#22c55e' : pct >= 40 ? C.blue : C.amber, borderRadius: '4px', transition: 'width 0.5s' }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
export default UserProjects