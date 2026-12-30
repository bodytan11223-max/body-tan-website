// Passes IV open times and bookings between the IV page and the portal. The key stays on the server.
export default async function handler(req, res) {
  const url = process.env.PORTAL_URL, key = process.env.IV_SITE_KEY || '';
  res.setHeader('Cache-Control', 'no-store');
  if (process.env.NEXT_PUBLIC_IV_BOOKING !== 'true' || !url) return res.status(404).json({ error: 'Not found' });
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ error: 'Not allowed' });
  const s = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
  try {
    let r;
    if (req.method === 'GET') {
      const q = req.query.menu ? new URLSearchParams({ menu: '1' }) : new URLSearchParams({ month: s(req.query.month, 7), drip: s(req.query.drip, 30), place: s(req.query.place, 5) });
      r = await fetch(url + '/api/iv/site?' + q, { headers: { 'x-iv-key': key }, signal: AbortSignal.timeout(10000) });
    } else {
      const b = req.body && typeof req.body === 'object' ? req.body : {};
      if (s(b.website, 100)) return res.status(200).json({ ok: true }); // hidden field: only bots fill it in
      const msg = { name: s(b.name, 80), phone: s(b.phone, 40), email: s(b.email, 120), dob: s(b.dob, 10), place: s(b.place, 5), ...Object.fromEntries(['street', 'apt', 'city', 'state', 'zip'].map((k) => [k, s(b.address && b.address[k], 120)])), drip: s(b.drip, 30), day: s(b.day, 10), start: Number(b.start), extras: s(b.extras, 200), texts: b.texts === true };
      r = await fetch(url + '/api/iv/site', { method: 'POST', headers: { 'x-iv-key': key, 'Content-Type': 'application/json' }, body: JSON.stringify(msg), signal: AbortSignal.timeout(10000) });
    }
    const out = await r.json();
    if (!r.ok && r.status !== 400) throw new Error(out.error || r.status);
    return res.status(r.status).json(out);
  } catch (e) {
    console.error('IV booking:', e.message);
    return res.status(502).json({ error: 'Online booking isn’t working right now. Please call 929-734-9858.' });
  }
}
