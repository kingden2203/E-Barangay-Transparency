// ─────────────────────────────────────────────────────────────────────────────
// AdminUI.jsx  —  Shared primitives for all admin pages
// Import what you need: import { PageHeader, Table, Modal, ... } from './AdminUI'
// ─────────────────────────────────────────────────────────────────────────────
import { useState, useEffect, useRef } from 'react'

// ── Design tokens (match landing page + dashboard) ─────────────────────────
export const C = {
  blue:    '#1e3a8a',
  blueLt:  '#eff6ff',
  blueMid: '#3b82f6',
  green:   '#16a34a',
  greenLt: '#dcfce7',
  amber:   '#d97706',
  amberLt: '#fef9c3',
  red:     '#dc2626',
  redLt:   '#fee2e2',
  gray:    '#6b7280',
  grayLt:  '#f3f6fb',
  border:  '#e5eaf3',
  text:    '#111827',
  textSub: '#6b7280',
  bg:      '#eef3fb',
  white:   '#ffffff',
}

// ── Status badge ────────────────────────────────────────────────────────────
const STATUS_MAP = {
  ongoing:    { bg: '#dbeafe', color: '#1e40af', label: 'Ongoing' },
  completed:  { bg: '#dcfce7', color: '#166534', label: 'Completed' },
  planned:    { bg: '#fef9c3', color: '#a16207', label: 'Planned' },
  cancelled:  { bg: '#f3f4f6', color: '#6b7280', label: 'Cancelled' },
  pending:    { bg: '#fef9c3', color: '#a16207', label: 'Pending' },
  processing: { bg: '#dbeafe', color: '#1e40af', label: 'Processing' },
  approved:   { bg: '#dcfce7', color: '#166534', label: 'Approved' },
  rejected:   { bg: '#fee2e2', color: '#991b1b', label: 'Rejected' },
  resolved:   { bg: '#dcfce7', color: '#166534', label: 'Resolved' },
  open:       { bg: '#fef3c7', color: '#92400e', label: 'Open' },
  active:     { bg: '#dcfce7', color: '#166534', label: 'Active' },
  inactive:   { bg: '#f3f4f6', color: '#6b7280', label: 'Inactive' },
  admin:      { bg: '#ede9fe', color: '#5b21b6', label: 'Admin' },
  staff:      { bg: '#dbeafe', color: '#1e40af', label: 'Staff' },
  resident:   { bg: '#f0fdf4', color: '#166534', label: 'Resident' },
}
export function StatusBadge({ status }) {
  const s = STATUS_MAP[status?.toLowerCase()] ?? { bg: '#f3f4f6', color: '#6b7280', label: status ?? '—' }
  return (
    <span style={{
      fontSize: '11px', fontWeight: 600,
      padding: '3px 10px', borderRadius: '20px',
      background: s.bg, color: s.color, whiteSpace: 'nowrap',
    }}>{s.label}</span>
  )
}

// ── Page header ─────────────────────────────────────────────────────────────
export function PageHeader({ title, subtitle, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: 0 }}>{title}</h1>
        {subtitle && <p style={{ fontSize: '13px', color: C.textSub, margin: '3px 0 0' }}>{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

// ── Stat bar (mini ledger) ───────────────────────────────────────────────────
export function StatBar({ stats }) {
  return (
    <div style={{
      background: C.white, border: `1px solid ${C.border}`,
      borderRadius: '12px', padding: '14px 24px',
      display: 'flex', alignItems: 'center', gap: '0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
      marginBottom: '20px', flexWrap: 'wrap', rowGap: '10px',
    }}>
      {stats.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'center', minWidth: '60px' }}>
            <div style={{ fontSize: '22px', fontWeight: 800, color: s.color ?? C.blue, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: '11px', color: C.textSub, marginTop: '2px', whiteSpace: 'nowrap' }}>{s.label}</div>
          </div>
          {i < stats.length - 1 && <div style={{ width: '1px', height: '30px', background: C.border, margin: '0 4px' }} />}
        </div>
      ))}
    </div>
  )
}

// ── Search + filter bar ──────────────────────────────────────────────────────
export function Toolbar({ search, onSearch, placeholder = 'Search…', children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '7px',
        background: C.white, border: `1px solid ${C.border}`,
        borderRadius: '8px', padding: '7px 12px', flex: '0 0 220px',
      }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input value={search} onChange={e => onSearch(e.target.value)}
          placeholder={placeholder}
          style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '13px', color: C.text, width: '100%', fontFamily: 'Inter,sans-serif' }}
        />
      </div>
      {children}
    </div>
  )
}

// ── Filter pill ──────────────────────────────────────────────────────────────
export function FilterPill({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding: '5px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 500,
      border: `1px solid ${active ? C.blue : C.border}`,
      background: active ? C.blue : C.white,
      color: active ? '#fff' : C.gray,
      cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap',
    }}>
      {label}
    </button>
  )
}

// ── Primary button ───────────────────────────────────────────────────────────
export function Btn({ children, onClick, variant = 'primary', size = 'md', style: extraStyle = {} }) {
  const base = {
    display: 'inline-flex', alignItems: 'center', gap: '6px',
    border: 'none', borderRadius: '8px', cursor: 'pointer',
    fontFamily: 'Inter,sans-serif', fontWeight: 600,
    transition: 'background 0.15s, opacity 0.15s',
    padding: size === 'sm' ? '5px 12px' : '8px 18px',
    fontSize: size === 'sm' ? '12px' : '13.5px',
  }
  const variants = {
    primary: { background: C.blue, color: '#fff' },
    danger:  { background: '#dc2626', color: '#fff' },
    ghost:   { background: C.grayLt, color: C.text, border: `1px solid ${C.border}` },
    outline: { background: C.white, color: C.blue, border: `1px solid ${C.blue}` },
  }
  return (
    <button onClick={onClick} style={{ ...base, ...variants[variant], ...extraStyle }}
      onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
      onMouseLeave={e => e.currentTarget.style.opacity = '1'}
    >{children}</button>
  )
}

// ── Icon button ──────────────────────────────────────────────────────────────
export function IconBtn({ icon, onClick, title, color = C.gray, hoverColor = C.blue, hoverBg = C.blueLt }) {
  return (
    <button onClick={onClick} title={title} style={{
      width: '28px', height: '28px', borderRadius: '6px',
      background: 'transparent', border: 'none', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color, transition: 'background 0.15s, color 0.15s',
    }}
    onMouseEnter={e => { e.currentTarget.style.background = hoverBg; e.currentTarget.style.color = hoverColor }}
    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = color }}
    >{icon}</button>
  )
}

// ── Table ────────────────────────────────────────────────────────────────────
export function Table({ columns, data, emptyMsg = 'No records found.' }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead>
            <tr style={{ background: C.grayLt, borderBottom: `1px solid ${C.border}` }}>
              {columns.map((col, i) => (
                <th key={i} style={{
                  padding: '10px 16px', textAlign: 'left',
                  fontSize: '11px', fontWeight: 700,
                  color: C.textSub, textTransform: 'uppercase', letterSpacing: '0.06em',
                  whiteSpace: 'nowrap',
                }}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr><td colSpan={columns.length} style={{ padding: '40px', textAlign: 'center', color: C.textSub }}>{emptyMsg}</td></tr>
            ) : data.map((row, ri) => (
              <tr key={ri} style={{ borderBottom: `1px solid ${C.border}` }}
                onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {columns.map((col, ci) => (
                  <td key={ci} style={{ padding: '11px 16px', color: C.text, verticalAlign: 'middle' }}>
                    {col.render ? col.render(row) : row[col.key] ?? '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

// ── Pagination ───────────────────────────────────────────────────────────────
export function Pagination({ page, total, pageSize = 10, onChange }) {
  const pages = Math.ceil(total / pageSize)
  if (pages <= 1) return null
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '14px' }}>
      <span style={{ fontSize: '12px', color: C.textSub }}>
        Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
      </span>
      <div style={{ display: 'flex', gap: '4px' }}>
        {[...Array(pages)].map((_, i) => (
          <button key={i} onClick={() => onChange(i + 1)} style={{
            width: '28px', height: '28px', borderRadius: '6px', border: `1px solid ${i + 1 === page ? C.blue : C.border}`,
            background: i + 1 === page ? C.blue : C.white,
            color: i + 1 === page ? '#fff' : C.text,
            fontSize: '12px', fontWeight: 600, cursor: 'pointer',
          }}>{i + 1}</button>
        ))}
      </div>
    </div>
  )
}

// ── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = '480px', footer }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const fn = (e) => { if (e.key === 'Escape') onClose() }
    if (open) document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [open, onClose])

  if (!open) return null
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(2px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.white, borderRadius: '16px',
        width, maxWidth: '95vw', maxHeight: '90vh',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
          <h3 style={{ margin: 0, fontSize: '15px', fontWeight: 700, color: C.text }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.gray, display: 'flex', alignItems: 'center', padding: '2px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>{children}</div>
        {/* Footer */}
        {footer && <div style={{ padding: '14px 20px', borderTop: `1px solid ${C.border}`, display: 'flex', justifyContent: 'flex-end', gap: '8px', flexShrink: 0 }}>{footer}</div>}
      </div>
    </div>
  )
}

// ── Form field ───────────────────────────────────────────────────────────────
export function Field({ label, required, children, error }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      {label && <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>
        {label}{required && <span style={{ color: '#ef4444', marginLeft: '2px' }}>*</span>}
      </label>}
      {children}
      {error && <p style={{ fontSize: '11.5px', color: '#ef4444', margin: '3px 0 0' }}>{error}</p>}
    </div>
  )
}

export function Input({ value, onChange, placeholder, type = 'text', disabled }) {
  return (
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled}
      style={{
        width: '100%', padding: '8px 12px', borderRadius: '8px',
        border: `1px solid ${C.border}`, fontSize: '13px',
        color: C.text, background: disabled ? C.grayLt : C.white,
        outline: 'none', fontFamily: 'Inter,sans-serif',
        boxSizing: 'border-box', transition: 'border-color 0.15s',
      }}
      onFocus={e => e.target.style.borderColor = C.blue}
      onBlur={e => e.target.style.borderColor = C.border}
    />
  )
}

export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
      style={{
        width: '100%', padding: '8px 12px', borderRadius: '8px',
        border: `1px solid ${C.border}`, fontSize: '13px',
        color: C.text, background: C.white, resize: 'vertical',
        outline: 'none', fontFamily: 'Inter,sans-serif',
        boxSizing: 'border-box', transition: 'border-color 0.15s',
      }}
      onFocus={e => e.target.style.borderColor = C.blue}
      onBlur={e => e.target.style.borderColor = C.border}
    />
  )
}

export function Select({ value, onChange, children }) {
  return (
    <select value={value} onChange={onChange} style={{
      width: '100%', padding: '8px 12px', borderRadius: '8px',
      border: `1px solid ${C.border}`, fontSize: '13px',
      color: C.text, background: C.white,
      outline: 'none', fontFamily: 'Inter,sans-serif',
      boxSizing: 'border-box', cursor: 'pointer',
    }}>
      {children}
    </select>
  )
}

// ── Confirm delete dialog ────────────────────────────────────────────────────
export function ConfirmModal({ open, onClose, onConfirm, title = 'Confirm Delete', message }) {
  return (
    <Modal open={open} onClose={onClose} title={title} width="380px"
      footer={<><Btn variant="ghost" onClick={onClose}>Cancel</Btn><Btn variant="danger" onClick={onConfirm}>Delete</Btn></>}
    >
      <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: '#fee2e2', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
        </div>
        <p style={{ fontSize: '13.5px', color: C.text, lineHeight: 1.6, margin: 0 }}>{message ?? 'Are you sure you want to delete this record? This action cannot be undone.'}</p>
      </div>
    </Modal>
  )
}

// ── Progress bar ─────────────────────────────────────────────────────────────
export function ProgressBar({ value, max, color = C.blue }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: C.textSub, marginBottom: '4px' }}>
        <span>Progress</span><span style={{ fontWeight: 600, color: C.text }}>{pct}%</span>
      </div>
      <div style={{ height: '6px', background: '#e5eaf3', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: pct >= 80 ? '#22c55e' : pct >= 40 ? color : '#f59e0b', borderRadius: '3px', transition: 'width 0.4s' }} />
      </div>
    </div>
  )
}

// ── Empty state ──────────────────────────────────────────────────────────────
export function Empty({ icon, title, subtitle }) {
  return (
    <div style={{ textAlign: 'center', padding: '50px 20px' }}>
      <div style={{ fontSize: '36px', marginBottom: '10px' }}>{icon}</div>
      <div style={{ fontSize: '15px', fontWeight: 700, color: C.text }}>{title}</div>
      {subtitle && <div style={{ fontSize: '13px', color: C.textSub, marginTop: '4px' }}>{subtitle}</div>}
    </div>
  )
}