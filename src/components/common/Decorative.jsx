export default function Decorative() {
  return (
    <>
      {/* Radial gradient background - exact from landing page */}
      <div style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0,
        background: `
          radial-gradient(ellipse 800px 600px at 80% 20%, rgba(255,255,255,0.45) 0%, transparent 70%),
          radial-gradient(ellipse 600px 400px at 10% 80%, rgba(200,220,255,0.25) 0%, transparent 70%)
        `,
      }} />

      {/* Dot grid top-left */}
      <div style={{
        position: 'fixed', top: '80px', left: '230px',
        display: 'grid', gridTemplateColumns: 'repeat(6, 8px)', gap: '6px',
        opacity: 0.2, pointerEvents: 'none', zIndex: 0,
      }}>
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} style={{ width: '4px', height: '4px', background: '#7ba7d4', borderRadius: '50%' }} />
        ))}
      </div>

      {/* Dot grid bottom-right */}
      <div style={{
        position: 'fixed', bottom: '80px', right: '40px',
        display: 'grid', gridTemplateColumns: 'repeat(5, 8px)', gap: '6px',
        opacity: 0.18, pointerEvents: 'none', zIndex: 0,
      }}>
        {Array.from({ length: 25 }).map((_, i) => (
          <div key={i} style={{ width: '4px', height: '4px', background: '#5a8fc4', borderRadius: '50%' }} />
        ))}
      </div>

      {/* Green triangle top-right */}
      <div style={{
        position: 'fixed', right: '80px', top: '120px',
        width: 0, height: 0,
        borderLeft: '12px solid transparent', borderRight: '12px solid transparent',
        borderTop: '20px solid #3cb371',
        opacity: 0.6, pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Orange triangle left */}
      <div style={{
        position: 'fixed', left: '240px', top: '55%',
        width: 0, height: 0,
        borderLeft: '10px solid transparent', borderRight: '10px solid transparent',
        borderTop: '16px solid #e07040',
        opacity: 0.5, pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Green circle */}
      <div style={{
        position: 'fixed', left: '228px', bottom: '120px',
        width: '10px', height: '10px',
        background: '#4caf50', borderRadius: '50%',
        opacity: 0.7, pointerEvents: 'none', zIndex: 0,
      }} />

      {/* Yellow circle outline */}
      <div style={{
        position: 'fixed', left: '226px', bottom: '96px',
        width: '12px', height: '12px',
        border: '2px solid #f59e0b', borderRadius: '50%',
        opacity: 0.65, pointerEvents: 'none', zIndex: 0,
      }} />
    </>
  )
}