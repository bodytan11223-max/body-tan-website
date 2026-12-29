// "HSA/FSA cards accepted" for a drip. It says accepted, not eligible: only the client's plan decides what it covers.
export default function HsaBadge() {
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
        <svg viewBox="0 0 60 44" width="54" height="40" aria-hidden="true" style={{ flex: 'none' }}>
          <defs><linearGradient id="hsa" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D9A26B" /><stop offset="1" stopColor="#865728" /></linearGradient></defs>
          <rect x="1" y="3" width="48" height="33" rx="5" fill="url(#hsa)" />
          <rect x="1" y="10" width="48" height="6" fill="#5E3A18" opacity=".55" />
          <rect x="7" y="23" width="15" height="3.500" rx="1.750" fill="#fff" opacity=".85" />
          <circle cx="47" cy="32" r="11" fill="#fff" /><circle cx="47" cy="32" r="9" fill="#865728" />
          <path d="M47 27v10M42 32h10" stroke="#fff" strokeWidth="2.800" strokeLinecap="round" />
        </svg>
        <span style={{ lineHeight: 1.25, color: '#1a1a1a' }}><b style={{ display: 'block', fontSize: 17, fontWeight: 700 }}>HSA/FSA</b><span style={{ fontSize: 14 }}>cards accepted</span></span>
      </div>
      <p style={{ marginTop: 8, fontSize: 13, lineHeight: 1.5, color: '#666' }}>For qualifying services. Depends on your medical needs and your plan.</p>
    </div>
  );
}
