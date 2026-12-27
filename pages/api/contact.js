// Sends the contact form to the "Body Tan Website Form" Google script, which logs it in a sheet and emails info@bodytanandwellness.com.
const SCRIPT_URL = process.env.CONTACT_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbz3bYOQAgUGz_IfFE1nYpPgAtDreYVcEJq8yI4i10UTfhzFXkfsbs8RiEsFSXYyvfcP3A/exec';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  const s = (k, n) => String(b[k] == null ? '' : b[k]).trim().slice(0, n);
  if (s('website', 100)) return res.status(200).json({ ok: true }); // hidden field: only bots fill it in
  const msg = { name: s('name', 100), email: s('email', 200), phone: s('phone', 40), message: s('message', 3000), texts: b.texts === true, wording: b.texts === true ? s('wording', 1000) : '', offers: b.offers === true, offersWording: b.offers === true ? s('offersWording', 1000) : '' };
  if (!msg.name || !/^\S+@\S+\.\S+$/.test(msg.email) || msg.phone.replace(/\D/g, '').length < 10) return res.status(400).json({ ok: false });
  try {
    const r = await fetch(SCRIPT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(msg) });
    const out = await r.json();
    if (!out.ok) throw new Error(out.error || 'not saved');
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Contact form not saved:', e.message);
    return res.status(502).json({ ok: false });
  }
}
