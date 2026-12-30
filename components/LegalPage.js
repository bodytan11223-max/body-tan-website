import React from 'react';
import Head from 'next/head';

const css = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #F8F3EE; color: #1a1a1a; font-family: 'Century Gothic', 'Raleway', Arial, sans-serif; }
  .lg a { color: #865728; }
  .lg-nav { background: #fff; border-bottom: 1px solid rgba(201,147,90,0.2); padding: 1rem 5vw; display: flex; justify-content: space-between; align-items: center; }
  .lg-nav img { height: 60px; width: auto; display: block; }
  .lg main { max-width: 760px; margin: 0 auto; padding: 56px 20px 72px; }
  .lg h1 { font-size: clamp(2rem, 5vw, 2.8rem); font-weight: 400; line-height: 1.2; margin-bottom: 0.6rem; }
  .lg h2 { font-size: 1.3rem; font-weight: 400; color: #865728; margin: 2.4rem 0 0.8rem; }
  .lg p, .lg li { font-size: 1rem; line-height: 1.75; color: #333; margin-bottom: 0.8rem; }
  .lg ul { padding-left: 1.4rem; }
  .lg footer { border-top: 1px solid rgba(201,147,90,0.2); padding: 2.5rem 5vw; text-align: center; font-size: 0.85rem; line-height: 2; }
  .lg footer a { margin: 0 0.8rem; display: inline-block; }
`;

export default function LegalPage({ title, description, children }) {
  return (
    <div className="lg">
      <Head>
        <title>{`${title} | Body Tan And Wellness Center`}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
        <link rel="icon" type="image/png" href="/sun-16.png" sizes="16x16" />
        <link rel="icon" type="image/png" href="/sun-32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/sun-192.png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/sun-apple.png" />
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </Head>
      <nav className="lg-nav">
        <a href="/"><img src="/logoo.png" alt="Body Tan And Wellness Center home" /></a>
        <span style={{ display: 'flex', gap: '1.5rem' }}><a href="/">Home</a><a href="https://portal.bodytanandwellness.com/my">Log in</a></span>
      </nav>
      <main>
        <h1>{title}</h1>
        <p>Last updated: December 29, 2026</p>
        {children}
      </main>
      <footer>
        <div>&copy; 1989&ndash;2026 Body Tan And Wellness Center &middot; Brooklyn, NY</div>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms &amp; Conditions</a>
        <a href="/health-safety">Health &amp; Safety</a>
      </footer>
    </div>
  );
}

export function ContactBlock() {
  return (
    <p>
      Body Tan And Wellness Center<br />
      721 Avenue U, Brooklyn, NY 11223<br />
      Phone: <a href="tel:7183752167">718-375-2167</a>
    </p>
  );
}
