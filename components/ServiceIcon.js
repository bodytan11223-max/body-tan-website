// The four service pictures on the home page: one glossy set, one color each.
const Shine = ({ id, from, to }) => <linearGradient id={id} x1="0.2" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>;
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
const ART = {
  sun: <>
    <defs><Shine id="si-sun" from="#FFD65C" to="#F28A1C" /></defs>
    {RAYS.map((a) => <rect key={a} x="29.2" y="3" width="5.6" height="11" rx="2.8" fill="url(#si-sun)" transform={`rotate(${a} 32 32)`} />)}
    <circle cx="32" cy="32" r="14.5" fill="url(#si-sun)" />
    <path d="M22.5 30a10 10 0 0 1 7-7.6" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".75" />
  </>,
  chair: <>
    <defs><Shine id="si-chair" from="#F48C8C" to="#C23B5A" /><Shine id="si-chair2" from="#D9566F" to="#9C2947" /></defs>
    <path d="M13 9.5C14 5 20 4 23.5 7c2 1.800 2.700 4.300 3.300 7L31 33H20.500c-3 0-4.700-1.700-5.300-4.500L12.600 14c-.3-1.500 0-3 .4-4.500Z" fill="url(#si-chair)" />
    <path d="M18 31h23c4 0 6.300 1.700 8 5l7.400 14.500c1.600 3.300-.4 6-3.400 6-2 0-3.500-1-4.500-3L42 43H24c-4.500 0-7-3-7-7Z" fill="url(#si-chair)" />
    <rect x="23" y="24.500" width="22" height="8" rx="4" fill="url(#si-chair2)" />
    <path d="M22 43h17l3 12.500c.4 1.700-.5 3-2.200 3H20.500c-1.700 0-2.700-1.300-2.200-3Z" fill="url(#si-chair2)" />
    <path d="M17.300 12.500c0-1.500 1-2.600 2.500-2.600" fill="none" stroke="#fff" strokeWidth="2.600" strokeLinecap="round" opacity=".75" />
    <path d="M36 8c3 2.500-3 5 0 8M44 8c3 2.500-3 5 0 8" fill="none" stroke="#E46A80" strokeWidth="2.800" strokeLinecap="round" />
  </>,
  spray: <>
    <defs><Shine id="si-spray" from="#E9A66A" to="#9A5426" /><Shine id="si-spray2" from="#B8703A" to="#6F3A18" /></defs>
    <rect x="14" y="26" width="25" height="34" rx="7" fill="url(#si-spray)" />
    <path d="M20 26v-4.500c0-2 1.500-3.500 3.500-3.500h6c2 0 3.500 1.500 3.500 3.500V26Z" fill="url(#si-spray2)" />
    <path d="M19 6h17c2.200 0 3.500 1.300 3.500 3.300v2.400c0 2-1.300 3.300-3.500 3.300h-3v4H20v-4.500c-2 0-3-1.300-3-3V8c0-1.200.8-2 2-2Z" fill="url(#si-spray)" />
    <path d="M19.500 34v11" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    {[[46, 10.500, 2.500], [53, 5.500, 2.300], [53, 15.500, 2.300], [60, 10.500, 2], [60, 2.500, 1.700], [60, 19, 1.700]].map(([x, y, r]) => <circle key={x + '-' + y} cx={x} cy={y} r={r} fill="#D98B4B" />)}
  </>,
  drop: <>
    <defs><Shine id="si-drop" from="#8AD4FF" to="#1E8FE6" /></defs>
    <path d="M32 3.500c1 0 1.800.5 2.500 1.500C41 14.500 50 28 50 40.500a18 18 0 0 1-36 0C14 28 23 14.500 29.500 5c.7-1 1.500-1.500 2.500-1.500Z" fill="url(#si-drop)" />
    <path d="M20.800 40c.3 5.500 3.500 9.500 8.200 11" fill="none" stroke="#fff" strokeWidth="3.200" strokeLinecap="round" opacity=".75" />
  </>,
};
export default function ServiceIcon({ name }) { return <svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true" style={{ display: 'block', margin: '0 auto' }}>{ART[name]}</svg>; }
