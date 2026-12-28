import React, { useState, useEffect, useRef } from 'react';
import Head from 'next/head';
// Names, prices, wording and pairings all live at the top of pages/IV.js.
import { css, DRIPS, SHOTS, SHOT_INFO, PAIRS, B12_SHOT, HIDDEN, HOME, PHONE, money, dripKey, setHash } from '../IV.js';

const pairsFor = (id) => DRIPS.filter((d, i) => (PAIRS[dripKey(d)] || []).includes(id) && DRIPS.findIndex((x) => dripKey(x) === dripKey(d)) === i);
const Pic = ({ s }) => <span className="pic"><img src={'/iv/shots/' + s.id + '.jpg'} alt={s.name + ' syringe'} loading="lazy" width="750" height="1000" /></span>;
const PriceNote = ({ s }) => s.id === 'b12' ? <>{money(SHOTS[s.name])} with a drip, {money(B12_SHOT)} on its own</> : <>{money(SHOTS[s.name])} with a drip</>;

export default function Shots() {
  const [open, setOpen] = useState(null);
  const dlg = useRef(null);
  // A link like /IV/shots#biotin opens that shot.
  useEffect(() => {
    const show = () => { const s = SHOT_INFO.find((x) => x.id === window.location.hash.slice(1)); if (s) setOpen(s); };
    show(); window.addEventListener('hashchange', show); return () => window.removeEventListener('hashchange', show);
  }, []);
  useEffect(() => { if (!open) return; setHash(open.id); if (dlg.current && !dlg.current.open) dlg.current.showModal(); }, [open]);

  return (
    <>
      <Head>
        <title>Vitamin Shots | Body Tan and Wellness, Brooklyn</title>
        <meta name="description" content="Vitamin shots at the Body Tan drip lounge on Avenue U in Brooklyn. Add one to any IV. Services provided by Abramov Wellness Family Health." />
        {HIDDEN && <meta name="robots" content="noindex, nofollow" />}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
        <link rel="icon" type="image/png" href="/sun-16.png" sizes="16x16" />
        <link rel="icon" type="image/png" href="/sun-32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/sun-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/sun-apple.png" />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </Head>

      {HIDDEN && <div className="pv wrap">Preview. Online booking isn’t on yet. To book, call {PHONE}.</div>}
      <nav className="nav wrap"><div className="in">
        <a href={HOME + '/'}><img src="/logoo.png" alt="Body Tan and Wellness Center home" /></a>
        <div className="links">
          <a href={HOME + '/#services'}>All services</a><a href="/IV#menu">IV menu</a><a href="/IV/shots">Shots</a><a href="/IV#members">Membership</a>
          <a href="/IV#book" className="gold">Book now</a>
        </div>
      </div></nav>

      <header className="hero" style={{ paddingBottom: 44 }}><div className="wrap">
        <p className="eye">Vitamin Shots</p>
        <h1>A Little Extra,<em>In Seconds</em></h1>
        <p>Add a shot to any IV. Tap one to see what it does and which drips it goes with.</p>
        <div className="row"><a className="gold" href="#shots">See the shots</a><a className="line" href="/IV#menu">See the IV menu</a></div>
      </div></header>

      <section id="shots" className="menu wrap"><div className="in">
        <p className="eye">The Shots</p>
        <h2>Pick Your<em>Boost</em></h2>
        <div className="grid">
          {SHOT_INFO.map((s) => (
            <button key={s.id} id={s.id} className="card" onClick={() => setOpen(s)}>
              <Pic s={s} />
              <span className="t"><b>{s.name}</b><span className="p">{money(SHOTS[s.name])}</span></span>
              <em>{s.aka}</em><small>{s.line}</small>
            </button>
          ))}
          <div className="card ask"><b>Just want B12?</b><small>A B12 shot on its own is {money(B12_SHOT)}. No drip needed. The other prices are for shots added to an IV.</small><a className="gold" href="tel:7183752167"><span>Call <span style={{ whiteSpace: 'nowrap' }}>{PHONE}</span></span></a></div>
        </div>
        <p className="by">A clinician reviews your health history before any shot and may recommend a different one or none at all. Services provided by Abramov Wellness Family Health. Colors are for illustration.</p>
      </div></section>

      <dialog ref={dlg} onClose={() => { setOpen(null); setHash(''); }} onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }} aria-labelledby="dt">
        {open && <>
          <button className="x" aria-label="Close" onClick={() => dlg.current.close()}>×</button>
          <Pic s={open} />
          <h3 id="dt">{open.name}</h3><em>{open.aka}</em>
          <div className="p" style={{ fontSize: 20 }}><PriceNote s={open} /></div>
          <p style={{ marginBottom: 18 }}>{open.about}</p>
          {open.note && <p className="note">{open.note}</p>}
          <p className="pairs"><b>Pairs well with</b>{pairsFor(open.id).map((d) => <a key={d.id} href={'/IV#' + dripKey(d)}>{d.name}<span>{d.level || d.consult ? 'from ' : ''}{money(d.price)}</span></a>)}</p>
          <a className="gold" href="/IV#book">Book an IV</a>
        </>}
      </dialog>

      <footer className="wrap">
        <img src="/logoo.png" alt="Body Tan" />
        <p>These statements have not been evaluated by the Food and Drug Administration. These services are not intended to diagnose, treat, cure or prevent any disease. In an emergency, call 911.</p>
        <p>© 1989–2026 Body Tan And Wellness Center, Brooklyn, NY</p>
        <p><a href={HOME + '/health-safety'}><u>Health &amp; Safety</u></a></p>
      </footer>
    </>
  );
}
