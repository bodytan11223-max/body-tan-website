import React from 'react';
import LegalPage, { ContactBlock } from '../components/LegalPage';

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" description="How Body Tan And Wellness Center in Brooklyn, NY collects, uses and protects your information, including text messaging.">
      <p>This policy explains how Body Tan And Wellness Center (&ldquo;Body Tan,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) handles your information when you use bodytanandwellness.com, contact us, visit our salon, or sign up for our text messages.</p>

      <h2>1. Information we collect</h2>
      <ul>
        <li><strong>What you give us:</strong> your name, email address, phone number, and anything you write in a message to us.</li>
        <li><strong>Salon records:</strong> information needed to serve you in person, such as proof of age, skin type, signed tanning forms, and appointment and purchase history.</li>
        <li><strong>Text message choices:</strong> whether you agreed to receive texts, and any opt-out request.</li>
        <li><strong>Basic website data:</strong> technical details such as your IP address, browser and device type.</li>
      </ul>

      <h2>2. How we use it</h2>
      <ul>
        <li>To answer your questions and schedule your visits.</li>
        <li>To provide our services safely and keep the records the law requires.</li>
        <li>To send text messages, only if you agreed to receive them.</li>
        <li>To run, protect and improve our website and salon.</li>
      </ul>

      <h2 id="sms">3. Text messaging (SMS)</h2>
      <p>You can sign up for texts on our website contact form or on our text message sign-up form at the salon. Service texts (such as appointment reminders, package notices, service updates and replies to your questions) and promotional offers each have their own checkbox. We send only the kind you check. Both boxes are optional and are not a condition of buying anything.</p>
      <ul>
        <li>Message frequency varies. Message and data rates may apply.</li>
        <li>Reply <strong>STOP</strong> at any time to opt out. Reply <strong>HELP</strong> for help, or call 718-375-2167.</li>
      </ul>
      <p><strong>We do not sell or share your SMS opt-in data or personal information with third parties for marketing purposes.</strong></p>
      <p><strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging opt-in data and consent will not be shared with any third parties</strong>, except the service providers that deliver our text messages for us.</p>

      <h2>4. How we share information</h2>
      <p>We do not sell your personal information. We share it only with:</p>
      <ul>
        <li>Service providers that help us run our business, such as website hosting, scheduling, payment and messaging companies, and only for that work.</li>
        <li>Government agencies or others when the law requires it, or when needed to protect someone&rsquo;s safety or our legal rights.</li>
        <li>A new owner, if the business is sold or transferred.</li>
      </ul>
      <p>The text messaging limits in Section 3 apply to everything in this section.</p>

      <h2>5. Keeping and protecting information</h2>
      <p>We keep information for as long as we need it to serve you and meet legal requirements. We take reasonable steps to protect it, but no system is completely secure.</p>

      <h2>6. Your choices</h2>
      <p>You can ask to see, correct or delete the personal information we have about you by calling or visiting us. We may need to keep some records where the law requires it. You can stop text messages at any time by replying STOP.</p>

      <h2>7. Age</h2>
      <p>Our website and text messages are meant for adults 18 and older. We do not knowingly collect information from children under 13 through this website.</p>

      <h2>8. Other websites</h2>
      <p>Our site links to other websites, such as Instagram and Facebook. Their own privacy policies apply there.</p>

      <h2>9. Changes</h2>
      <p>If we change this policy, we will post the new version here and update the date at the top.</p>

      <h2>10. Contact us</h2>
      <ContactBlock />
      <p>See also our <a href="/terms">Terms &amp; Conditions</a>.</p>
    </LegalPage>
  );
}
