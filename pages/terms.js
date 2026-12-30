import React from 'react';
import LegalPage, { ContactBlock } from '../components/LegalPage';

export default function Terms() {
  return (
    <LegalPage title="Terms & Conditions" description="Terms for using the Body Tan And Wellness Center website, services and text messages.">
      <p>These terms apply when you use bodytanandwellness.com, visit Body Tan And Wellness Center (&ldquo;Body Tan,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;), or sign up for our text messages. By using our website or services, you agree to them.</p>

      <h2 id="sms">1. Text messaging terms</h2>
      <ul>
        <li><strong>Program name:</strong> Body Tan And Wellness Center text messages.</li>
        <li><strong>What you will get:</strong> appointment reminders, replies to your questions, service updates and promotional offers.</li>
        <li><strong>How to sign up:</strong> there are {process.env.NEXT_PUBLIC_IV_PUBLIC === 'true' ? 'three' : 'two'} ways. Online, enter your phone number and check one or both text message boxes on our <a href="/#contact">website contact form</a>.{process.env.NEXT_PUBLIC_IV_PUBLIC === 'true' && <> When you book an IV online, you can check the service texts box on the booking form.</>} In person, fill in, check and sign our <a href="/text-sign-up-form.pdf">text message sign-up form</a> at the salon. Service texts and promotional offers each have their own box. Either way, both boxes are optional, and agreeing to texts is not a condition of buying anything.</li>
        <li><strong>Frequency:</strong> message frequency varies.</li>
        <li><strong>Cost:</strong> message and data rates may apply, depending on your mobile plan.</li>
        <li><strong>To stop:</strong> reply <strong>STOP</strong> to any message. You may get one last text confirming you are opted out.</li>
        <li><strong>For help:</strong> reply <strong>HELP</strong>, or call <a href="tel:7183752167">718-375-2167</a>.</li>
        <li><strong>Delivery:</strong> mobile carriers are not liable for delayed or undelivered messages.</li>
        <li><strong>Privacy:</strong> we do not share your mobile information with third parties for marketing. See our <a href="/privacy">Privacy Policy</a>.</li>
      </ul>

      <h2>2. Tanning and your safety</h2>
      <p>You must be 18 or older with valid photo ID to use UV tanning. You must complete our required forms, wear protective eyewear, and follow staff instructions and exposure limits. UV tanning carries real health risks, including skin cancer. Please read our <a href="/health-safety">Health &amp; Safety</a> page and talk to a doctor if you have any concerns.</p>
      <p>Tell our staff about medicines, products or conditions that could make your skin more sensitive. We may decline a service if we believe it is not safe for you.</p>

      <h2>3. Appointments and prices</h2>
      <p>Sending a message through our website does not book an appointment until we confirm it. Prices, services and hours may change. Any terms we give you when you buy a service or package also apply.</p>
      <p><strong>Monthly IV packages:</strong> when you join online, we charge your card the package price that day, then the same price on the same day every month until you cancel. Cancel any time when you <a href="https://portal.bodytanandwellness.com/my">log in</a>, on your package page, or at <a href="tel:9297349858">929-734-9858</a>. Cancel before your next charge date and you won&rsquo;t be charged again. You can use your package through the end of the month you paid for. If the medical provider doesn&rsquo;t approve you for IVs, you get a full refund.</p>

      <h2>4. Services by other providers</h2>
      <p>Some services at our location may be provided by independent businesses. Where that is the case, that provider is responsible for its services and may have its own terms.</p>

      <h2>5. Using our website</h2>
      <p>Website content is general information, not medical advice. Our name, logo and content belong to Body Tan or their owners and may not be used without permission. Please do not misuse the site or send false information through it.</p>

      <h2>6. Limits on our responsibility</h2>
      <p>We provide the website &ldquo;as is&rdquo; and cannot promise it will always be available or free of errors. To the extent the law allows, we are not responsible for indirect losses that come from using the website. Nothing in these terms limits any right or responsibility that the law does not allow us to limit.</p>

      <h2>7. Governing law</h2>
      <p>New York State law applies to these terms.</p>

      <h2>8. Changes</h2>
      <p>We may update these terms. The current version will always be on this page with the date at the top.</p>

      <h2>9. Contact us</h2>
      <ContactBlock />
    </LegalPage>
  );
}
