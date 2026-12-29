// Address suggestions (?q=) and city and state for a ZIP (?z=), from the portal.
export default async function handler(req, res) {
  const url = process.env.PORTAL_URL, z = String(req.query.z || '').slice(0, 5), q = String(req.query.q || '').slice(0, 80);
  if (process.env.NEXT_PUBLIC_IV_BOOKING !== 'true' || !url) return res.status(404).json({});
  res.setHeader('Cache-Control', 'private, max-age=300');
  try { const r = await fetch(url + (z ? '/api/zip?z=' + encodeURIComponent(z) : '/api/address?q=' + encodeURIComponent(q)), { signal: AbortSignal.timeout(6000) }); return res.status(200).json(await r.json()); } catch (e) { return res.status(200).json(z ? {} : []); }
}
