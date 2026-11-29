import type { Metadata } from "next";
import Link from "next/link";

import { ContactLines, Fact, LegalPage } from "@/components/legal";
import { legal, partner } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How Joe Wa EV collects, uses, shares and protects your details, and your rights under the Kenya Data Protection Act, 2019.",
  alternates: { canonical: "/privacy" },
};

// The dashboard's /privacy must carry the same text (PRIVACY_VERSION in lib/leads.ts).
// Unconfirmed facts live in `legal` (lib/site.ts); open questions in docs/launch-questions.md.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice">
      <p>
        This notice explains what details Joe Wa EV collects through this website, why, who we share them with and the rights you have under the Kenya
        Data Protection Act, 2019.
      </p>

      <h2>Who we are</h2>
      <p>
        <Fact value={legal.name} /> (&quot;Joe Wa EV&quot;, &quot;we&quot;) is the data controller for the details you give us. We are registered with
        the Office of the Data Protection Commissioner (ODPC) under number <Fact value={legal.odpcNumber} />.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>If you apply to drive:</strong> your name, phone number, the area you drive in, your preferred plan, and whether you hold a driving licence
          and can pay the deposit.
        </li>
        <li>
          <strong>If you register interest in investing:</strong> your name, phone number, email address, how many vehicles you are interested in and the
          best time to call you.
        </li>
        <li>
          <strong>If you message us on WhatsApp, call or email:</strong> what you send us.
        </li>
        <li>
          <strong>When you visit the site:</strong> anonymous visit counts (pages viewed, referring site, device type and country) through Plausible
          Analytics, which uses no cookies and does not identify you.
        </li>
      </ul>
      <p>We do not ask for sensitive personal data such as health or religion through this site.</p>

      <h2>Why we use it</h2>
      <ul>
        <li>To call you about your application or enquiry.</li>
        <li>If you become a driver or investor: to prepare and run your contract, record payments, send SMS receipts and reminders, and pay investors.</li>
        <li>To keep the site working and secure, and to understand which pages help people.</li>
        <li>To meet our legal, tax and accounting duties.</li>
      </ul>
      <p>We do not sell your details and do not use them for advertising.</p>

      <h2>Our lawful basis</h2>
      <p>
        We use your details because you agreed to it when you sent a form, because we need them to take steps towards or perform a contract with you,
        and where the law requires us to keep records.
      </p>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>{partner.name}</strong>, our lease-to-own partner, when you apply for lease to own, so that they can assess and run your lease-to-own
          agreement.
        </li>
        <li>
          <strong>Service providers</strong> who run things for us: our website and system hosting, SMS and M-Pesa payment services, and Plausible
          Analytics. They may only use your details to provide that service.
        </li>
        <li>
          <strong>WhatsApp (Meta)</strong>, if you choose to contact us on WhatsApp.
        </li>
        <li>
          <strong>Authorities</strong>, when Kenyan law requires it.
        </li>
      </ul>

      <h2>Storage outside Kenya</h2>
      <p>
        Some of our service providers store data outside Kenya. When they do, we only use providers that commit to protecting it to the standard the
        Data Protection Act requires.
      </p>

      <h2>How long we keep it</h2>
      <ul>
        <li>If you do not become a driver or investor, we delete your details 12 months after you send the form.</li>
        <li>
          If you do, we keep your contract and payment records for <Fact value={legal.customerRetentionYears && `${legal.customerRetentionYears} years`} />{" "}
          after it ends, as tax and accounting law requires.
        </li>
      </ul>

      <h2>Your rights</h2>
      <p>You can ask us at any time to:</p>
      <ul>
        <li>show you the details we hold about you, or give you a copy;</li>
        <li>correct details that are wrong;</li>
        <li>delete your details, or stop or limit how we use them;</li>
        <li>withdraw your consent, without affecting what we did before.</li>
      </ul>
      <p>
        If you are unhappy with how we handle your details, you can complain to the Office of the Data Protection Commissioner at{" "}
        <a href="https://www.odpc.go.ke" className="font-semibold text-forest underline" target="_blank" rel="noopener noreferrer">odpc.go.ke</a>.
      </p>

      <h2>Age</h2>
      <p>Our services are for adults aged 18 or over. We do not knowingly collect details from anyone younger.</p>

      <h2>Changes</h2>
      <p>If we change this notice, we update it here and change the date at the top.</p>

      <h2>Contact us</h2>
      <p>To use any of your rights or ask a question, contact:</p>
      <ContactLines />
      <p>
        See also our <Link href="/terms" className="font-semibold text-forest underline">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
