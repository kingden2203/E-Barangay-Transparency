import { useState } from 'react'

const C = { blue: '#1e3a8a', blueLt: '#eff6ff', border: '#e5eaf3', text: '#111827', sub: '#6b7280', grayLt: '#f3f6fb', white: '#ffffff', green: '#16a34a', greenLt: '#dcfce7' }

function Section({ title, children }) {
  return (
    <div style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '14px', overflow: 'hidden', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
      <div style={{ padding: '13px 20px', borderBottom: `1px solid ${C.border}`, background: C.grayLt }}>
        <h2 style={{ fontSize: '14px', fontWeight: 700, color: C.text, margin: 0 }}>{title}</h2>
      </div>
      <div style={{ padding: '20px' }}>{children}</div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{ display: 'block', fontSize: '12.5px', fontWeight: 600, color: C.text, marginBottom: '5px' }}>{label}</label>
      {children}
    </div>
  )
}

function Inp({ value, onChange, type = 'text', placeholder, disabled }) {
  return (
    <input type={type} value={value} onChange={onChange} placeholder={placeholder} disabled={disabled}
      style={{ width: '100%', padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: '8px', fontSize: '13px', fontFamily: 'Inter,sans-serif', outline: 'none', boxSizing: 'border-box', background: disabled ? C.grayLt : C.white, color: C.text }}
      onFocus={e => { if (!disabled) e.target.style.borderColor = C.blue }}
      onBlur={e => e.target.style.borderColor = C.border}
    />
  )
}

export default function UserProfile() {
  const [saved, setSaved] = useState('')
  const save = (k) => { setSaved(k); setTimeout(() => setSaved(''), 2500) }

  const [info, setInfo] = useState({ first: 'Juan', last: 'Dela Cruz', email: 'juan@gmail.com', phone: '09171234567', address: 'Purok 3, Barangay Block Chain', birthdate: '1990-05-15', gender: 'Male', purok: 'Purok 3' })
  const fi = k => e => setInfo(p => ({ ...p, [k]: e.target.value }))

  const [pw, setPw] = useState({ current: '', newpw: '', confirm: '' })
  const fpw = k => e => setPw(p => ({ ...p, [k]: e.target.value }))

  const [notif, setNotif] = useState({ email_updates: true, sms_alerts: false, request_status: true, event_reminders: true })

  const ACTIVITY = [
    { msg: 'Submitted Barangay Clearance request', time: '2 days ago', icon: '📄' },
    { msg: 'Filed complaint: Noise disturbance',    time: '4 days ago', icon: '📢' },
    { msg: 'Downloaded Annual Budget Report 2024',  time: '1 week ago', icon: '⬇️' },
    { msg: 'Account created',                       time: '2 months ago', icon: '✅' },
  ]

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 800, color: C.text, margin: '0 0 4px' }}>My Profile</h1>
        <p style={{ fontSize: '13px', color: C.sub, margin: 0 }}>Manage your account information and preferences</p>
      </div>

      {/* Profile card */}
      <div style={{ background: 'linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)', borderRadius: '16px', padding: '22px 24px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '18px' }}>
        <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.2)', border: '3px solid rgba(255,255,255,0.4)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 800, color: '#fff', flexShrink: 0 }}>
          J
        </div>
        <div>
          <div style={{ fontSize: '20px', fontWeight: 800, color: '#fff' }}>{info.first} {info.last}</div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', marginTop: '2px' }}>{info.email} · Resident</div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: 700, background: 'rgba(255,255,255,0.15)', color: '#fff', padding: '2px 10px', borderRadius: '20px' }}>Resident</span>
            <span style={{ fontSize: '11px', fontWeight: 700, background: 'rgba(34,197,94,0.25)', color: '#86efac', padding: '2px 10px', borderRadius: '20px' }}>● Active</span>
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px' }}>
          {[{ label: '2', sub: 'Requests' }, { label: '1', sub: 'Complaints' }, { label: '3', sub: 'Downloads' }].map((s, i) => (
            <div key={i} style={{ textAlign: 'center', background: 'rgba(255,255,255,0.1)', borderRadius: '10px', padding: '8px 14px' }}>
              <div style={{ fontSize: '18px', fontWeight: 800, color: '#fff' }}>{s.label}</div>
              <div style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.6)' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '16px' }}>
        <div>
          {/* Personal Info */}
          <Section title="Personal Information">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Field label="First Name"><Inp value={info.first} onChange={fi('first')} /></Field>
              <Field label="Last Name"><Inp value={info.last} onChange={fi('last')} /></Field>
              <Field label="Email Address"><Inp value={info.email} onChange={fi('email')} type="email" /></Field>
              <Field label="Phone Number"><Inp value={info.phone} onChange={fi('phone')} /></Field>
              <Field label="Date of Birth"><Inp value={info.birthdate} onChange={fi('birthdate')} type="date" /></Field>
              <Field label="Gender">
                <select value={info.gender} onChange={fi('gender')} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: '8px', fontSize: '13px', fontFamily: 'Inter,sans-serif', outline: 'none', background: C.white }}>
                  <option>Male</option><option>Female</option><option>Prefer not to say</option>
                </select>
              </Field>
              <Field label="Purok">
                <select value={info.purok} onChange={fi('purok')} style={{ width: '100%', padding: '8px 12px', border: `1px solid ${C.border}`, borderRadius: '8px', fontSize: '13px', fontFamily: 'Inter,sans-serif', outline: 'none', background: C.white }}>
                  {['Purok 1','Purok 2','Purok 3','Purok 4','Purok 5','Purok 6','Purok 7','Purok 8'].map(p => <option key={p}>{p}</option>)}
                </select>
              </Field>
              <Field label="Username"><Inp value="juandc" disabled /></Field>
            </div>
            <Field label="Home Address"><Inp value={info.address} onChange={fi('address')} /></Field>
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              {saved === 'info' && <span style={{ fontSize: '12.5px', color: C.green, fontWeight: 600 }}>✓ Saved!</span>}
              <button onClick={() => save('info')} style={{ padding: '8px 20px', background: C.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>Save Changes</button>
            </div>
          </Section>

          {/* Change Password */}
          <Section title="Change Password">
            <div style={{ maxWidth: '360px' }}>
              <Field label="Current Password"><Inp value={pw.current} onChange={fpw('current')} type="password" placeholder="Enter current password" /></Field>
              <Field label="New Password"><Inp value={pw.newpw} onChange={fpw('newpw')} type="password" placeholder="Min. 8 characters" /></Field>
              <Field label="Confirm New Password"><Inp value={pw.confirm} onChange={fpw('confirm')} type="password" placeholder="Repeat new password" /></Field>
              {pw.newpw && pw.confirm && pw.newpw !== pw.confirm && <p style={{ fontSize: '12px', color: '#ef4444', margin: '-6px 0 12px' }}>Passwords do not match.</p>}
              <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '10px' }}>
                {saved === 'pw' && <span style={{ fontSize: '12.5px', color: C.green, fontWeight: 600 }}>✓ Password changed!</span>}
                <button onClick={() => { if (pw.newpw === pw.confirm && pw.newpw.length >= 8) { setPw({ current:'', newpw:'', confirm:'' }); save('pw') }}} style={{ padding: '8px 20px', background: C.blue, color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', fontFamily: 'Inter,sans-serif' }}>Update Password</button>
              </div>
            </div>
          </Section>
        </div>

        {/* Right col */}
        <div>
          {/* Notifications */}
          <Section title="Notification Preferences">
            {[
              { key: 'email_updates',    label: 'Email updates',       desc: 'Receive email for status changes' },
              { key: 'sms_alerts',       label: 'SMS alerts',           desc: 'Get SMS for urgent notices' },
              { key: 'request_status',   label: 'Request status',       desc: 'Notify when request is updated' },
              { key: 'event_reminders',  label: 'Event reminders',      desc: 'Reminders for upcoming events' },
            ].map(item => (
              <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 0', borderBottom: `1px solid ${C.border}` }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: C.text }}>{item.label}</div>
                  <div style={{ fontSize: '11.5px', color: C.sub }}>{item.desc}</div>
                </div>
                <button onClick={() => setNotif(p => ({ ...p, [item.key]: !p[item.key] }))} style={{
                  width: '38px', height: '22px', borderRadius: '11px', border: 'none', cursor: 'pointer',
                  background: notif[item.key] ? C.blue : '#d1d5db', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
                }}>
                  <span style={{ position: 'absolute', top: '2px', left: notif[item.key] ? '18px' : '2px', width: '18px', height: '18px', borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                </button>
              </div>
            ))}
          </Section>

          {/* Recent Activity */}
          <Section title="Recent Activity">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {ACTIVITY.map((a, i) => (
                <div key={i} style={{ display: 'flex', gap: '10px', padding: '9px 0', borderBottom: i < ACTIVITY.length - 1 ? `1px solid ${C.border}` : 'none' }}>
                  <span style={{ fontSize: '16px', flexShrink: 0 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontSize: '12.5px', color: C.text, fontWeight: 500 }}>{a.msg}</div>
                    <div style={{ fontSize: '11px', color: C.sub, marginTop: '1px' }}>{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  )
}