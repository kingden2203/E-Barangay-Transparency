import { useState } from 'react'
import { PageHeader, Field, Input, Textarea, Select, Btn, C } from './AdminUI'

function Section({ title, subtitle, children }) {
  return (
    <div style={{ background: '#fff', border: `1px solid ${C.border}`, borderRadius: '14px', overflow: 'hidden', marginBottom: '20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
      <div style={{ padding: '16px 24px', borderBottom: `1px solid ${C.border}`, background: C.grayLt }}>
        <h2 style={{ fontSize: '14px', fontWeight: 700, color: C.text, margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontSize: '12px', color: C.textSub, margin: '3px 0 0' }}>{subtitle}</p>}
      </div>
      <div style={{ padding: '20px 24px' }}>{children}</div>
    </div>
  )
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '12px 0', borderBottom: `1px solid ${C.border}` }}>
      <div>
        <div style={{ fontSize: '13.5px', fontWeight: 600, color: C.text }}>{label}</div>
        {description && <div style={{ fontSize: '12px', color: C.textSub, marginTop: '2px' }}>{description}</div>}
      </div>
      <button onClick={() => onChange(!checked)} style={{
        width: '42px', height: '24px', borderRadius: '12px', border: 'none', cursor: 'pointer',
        background: checked ? C.blue : '#d1d5db', position: 'relative', transition: 'background 0.2s', flexShrink: 0,
      }}>
        <span style={{
          position: 'absolute', top: '3px', left: checked ? '21px' : '3px',
          width: '18px', height: '18px', borderRadius: '50%', background: '#fff',
          transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
  )
}

function SaveRow({ onSave, saved }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
      {saved && <span style={{ fontSize: '12.5px', color: C.green, fontWeight: 600 }}>✓ Saved successfully</span>}
      <Btn onClick={onSave}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>Save Changes</Btn>
    </div>
  )
}

export default function Settings() {
  const [saved, setSaved] = useState('')
  const save = (section) => { setSaved(section); setTimeout(() => setSaved(''), 2500) }

  // Barangay info
  const [info, setInfo] = useState({
    name: 'Barangay Block Chain', city: 'Nantnor', province: 'Zambales',
    address: '221 Nantnor, Philippines', phone: '(218) 987-5750',
    email: 'sdurm@gmail.com', zip: '2200', captain: 'Ricardo M. Santos',
    motto: 'Transparency and Accountability for All',
    hours_weekday: '8:00 AM – 5:00 PM', hours_saturday: '8:00 AM – 12:00 PM',
  })
  const fi = (k) => (e) => setInfo(p => ({ ...p, [k]: e.target.value }))

  // Notifications
  const [notif, setNotif] = useState({ email_requests: true, email_complaints: true, sms_urgent: false, weekly_report: true, monthly_report: false })
  const fn = (k) => (v) => setNotif(p => ({ ...p, [k]: v }))

  // Security
  const [sec, setSec] = useState({ two_factor: false, login_lockout: true, session_timeout: '60', pass_expiry: '90', audit_log: true })
  const fs = (k) => (v) => setSec(p => ({ ...p, [k]: typeof v === 'boolean' ? v : v.target.value }))

  // System
  const [sys, setSys] = useState({ maintenance: false, public_registration: true, comments_moderation: true, max_upload_mb: '20', timezone: 'Asia/Manila', date_format: 'MMM D, YYYY' })
  const fsy = (k) => (v) => setSys(p => ({ ...p, [k]: typeof v === 'boolean' ? v : v.target.value }))

  // Password change
  const [pw, setPw] = useState({ current: '', new: '', confirm: '' })
  const fpw = (k) => (e) => setPw(p => ({ ...p, [k]: e.target.value }))

  return (
    <div>
      <PageHeader title="Settings" subtitle="Configure barangay system preferences and security" />

      {/* Barangay Information */}
      <Section title="Barangay Information" subtitle="Update the official barangay details shown on the public portal">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <Field label="Barangay Name"><Input value={info.name} onChange={fi('name')} /></Field>
          <Field label="Barangay Captain"><Input value={info.captain} onChange={fi('captain')} /></Field>
          <Field label="City / Municipality"><Input value={info.city} onChange={fi('city')} /></Field>
          <Field label="Province"><Input value={info.province} onChange={fi('province')} /></Field>
          <Field label="Contact Number"><Input value={info.phone} onChange={fi('phone')} /></Field>
          <Field label="Official Email"><Input value={info.email} onChange={fi('email')} type="email" /></Field>
          <Field label="Weekday Hours"><Input value={info.hours_weekday} onChange={fi('hours_weekday')} /></Field>
          <Field label="Saturday Hours"><Input value={info.hours_saturday} onChange={fi('hours_saturday')} /></Field>
        </div>
        <Field label="Full Address"><Input value={info.address} onChange={fi('address')} /></Field>
        <Field label="Barangay Motto / Tagline"><Textarea value={info.motto} onChange={fi('motto')} rows={2} /></Field>
        <SaveRow onSave={() => save('info')} saved={saved === 'info'} />
      </Section>

      {/* Notifications */}
      <Section title="Notifications" subtitle="Control when and how the system sends alerts">
        <Toggle label="Email on new document request"  description="Send email to admin when a resident submits a request" checked={notif.email_requests}   onChange={fn('email_requests')} />
        <Toggle label="Email on new complaint"         description="Send email to admin when a complaint is filed"         checked={notif.email_complaints} onChange={fn('email_complaints')} />
        <Toggle label="SMS for urgent matters"         description="Send SMS alerts for high-priority items"               checked={notif.sms_urgent}       onChange={fn('sms_urgent')} />
        <Toggle label="Weekly activity summary"        description="Receive a weekly email digest of system activity"      checked={notif.weekly_report}    onChange={fn('weekly_report')} />
        <Toggle label="Monthly analytics report"       description="Receive a monthly summary report by email"            checked={notif.monthly_report}   onChange={fn('monthly_report')} />
        <SaveRow onSave={() => save('notif')} saved={saved === 'notif'} />
      </Section>

      {/* Security */}
      <Section title="Security" subtitle="Protect your system and resident data">
        <Toggle label="Two-factor authentication"   description="Require 2FA for admin and staff logins"              checked={sec.two_factor}    onChange={fs('two_factor')} />
        <Toggle label="Account lockout on failures" description="Lock accounts after 5 consecutive failed login attempts" checked={sec.login_lockout} onChange={fs('login_lockout')} />
        <Toggle label="Audit logging"               description="Log all admin actions for accountability"             checked={sec.audit_log}     onChange={fs('audit_log')} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginTop: '16px' }}>
          <Field label="Session Timeout (minutes)">
            <Select value={sec.session_timeout} onChange={fs('session_timeout')}>
              {['15', '30', '60', '120', '240'].map(v => <option key={v} value={v}>{v} minutes</option>)}
            </Select>
          </Field>
          <Field label="Password Expiry (days)">
            <Select value={sec.pass_expiry} onChange={fs('pass_expiry')}>
              {['30', '60', '90', '180', 'never'].map(v => <option key={v} value={v}>{v === 'never' ? 'Never' : `${v} days`}</option>)}
            </Select>
          </Field>
        </div>
        <SaveRow onSave={() => save('security')} saved={saved === 'security'} />
      </Section>

      {/* System */}
      <Section title="System Preferences" subtitle="General system behavior and configuration">
        <Toggle label="Maintenance mode"           description="Temporarily take the public portal offline"     checked={sys.maintenance}           onChange={fsy('maintenance')} />
        <Toggle label="Allow public registration"  description="Let residents register their own accounts"      checked={sys.public_registration}   onChange={fsy('public_registration')} />
        <Toggle label="Comment moderation"         description="Require admin approval before comments appear"  checked={sys.comments_moderation}   onChange={fsy('comments_moderation')} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px', marginTop: '16px' }}>
          <Field label="Max Upload Size (MB)">
            <Select value={sys.max_upload_mb} onChange={fsy('max_upload_mb')}>
              {['5', '10', '20', '50'].map(v => <option key={v} value={v}>{v} MB</option>)}
            </Select>
          </Field>
          <Field label="Timezone">
            <Select value={sys.timezone} onChange={fsy('timezone')}>
              <option value="Asia/Manila">Asia/Manila (PHT)</option>
              <option value="UTC">UTC</option>
            </Select>
          </Field>
          <Field label="Date Format">
            <Select value={sys.date_format} onChange={fsy('date_format')}>
              <option value="MMM D, YYYY">Dec 14, 2024</option>
              <option value="DD/MM/YYYY">14/12/2024</option>
              <option value="YYYY-MM-DD">2024-12-14</option>
            </Select>
          </Field>
        </div>
        <SaveRow onSave={() => save('system')} saved={saved === 'system'} />
      </Section>

      {/* Change Password */}
      <Section title="Change Admin Password" subtitle="Update your account password">
        <div style={{ maxWidth: '400px' }}>
          <Field label="Current Password"><Input value={pw.current} onChange={fpw('current')} type="password" placeholder="Enter current password" /></Field>
          <Field label="New Password"><Input value={pw.new} onChange={fpw('new')} type="password" placeholder="Min. 8 characters" /></Field>
          <Field label="Confirm New Password"><Input value={pw.confirm} onChange={fpw('confirm')} type="password" placeholder="Repeat new password" /></Field>
          {pw.new && pw.confirm && pw.new !== pw.confirm && (
            <p style={{ fontSize: '12px', color: '#ef4444', margin: '-8px 0 12px' }}>Passwords do not match.</p>
          )}
          <SaveRow onSave={() => { if (pw.new === pw.confirm && pw.new.length >= 8) { setPw({ current: '', new: '', confirm: '' }); save('password') }}} saved={saved === 'password'} />
        </div>
      </Section>

      {/* Danger zone */}
      <Section title="Danger Zone" subtitle="Irreversible system actions — proceed with caution">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Clear all audit logs',     desc: 'Permanently delete all system activity logs.',        action: 'Clear Logs' },
            { label: 'Reset all user passwords', desc: 'Force all users to reset their password on next login.', action: 'Reset Passwords' },
            { label: 'Factory reset system',     desc: 'Wipe all data and restore to default state. Cannot be undone.', action: 'Factory Reset' },
          ].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', border: '1px solid #fecaca', borderRadius: '10px', background: '#fff5f5' }}>
              <div>
                <div style={{ fontSize: '13.5px', fontWeight: 600, color: '#991b1b' }}>{item.label}</div>
                <div style={{ fontSize: '12px', color: '#dc2626', marginTop: '2px' }}>{item.desc}</div>
              </div>
              <Btn variant="danger" size="sm">{item.action}</Btn>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}