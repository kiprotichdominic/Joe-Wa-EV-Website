import type { Metadata } from "next";
import Link from "next/link";

import { ContactLines, Fact, LegalPage } from "@/components/legal";
import { legal, partner } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using the Joe Wa EV website, and how the prices and offers shown here relate to your signed contract.",
  alternates: { canonical: "/terms" },
};

const vat = legal.pricesIncludeVat === null ? null : legal.pricesIncludeVat ? "include VAT" : "do not include VAT, which is added at the current rate";

// Unconfirmed facts live in `legal` (lib/site.ts); open questions in docs/launch-questions.md.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>
        These terms apply to your use of this website. By using it, you accept them. They do not replace the contract you sign with us: your signed
        lease, lease-to-own or investor agreement always comes first.
      </p>

      <h2>Who we are</h2>
      <p>
        This website is run by <Fact value={legal.name} />, of <Fact value={legal.registeredAddress} /> (&quot;Joe Wa EV&quot;, &quot;we&quot;). We lease
        electric cars by the day to ride-hailing drivers in Nairobi, offer lease to own together with {partner.name}, and work with investors who fund
        vehicles.
      </p>

      <h2>Nothing on this site is a binding offer</h2>
      <p>
        Rates, deposits, plans, vehicle details, ownership terms and investor amounts on this site are a guide. They can change, and they only bind us
        once they are written into a contract we both sign. If anything on this site differs from your contract, your contract applies.
      </p>

      <h2>Who can use our services</h2>
      <p>
        You must be 18 or over and able to sign a contract under Kenyan law. To drive, you also need a valid Kenyan driving licence and national ID. Sending
        a form does not guarantee that we will offer you a vehicle or an investment.
      </p>

      <h2>Leasing and lease to own</h2>
      <ul>
        <li>Vehicles, models and availability can change without notice.</li>
        <li>Range figures are manufacturer figures for a full charge. Real range depends on driving, traffic, load and battery condition.</li>
        <li>
          Lease to own is offered together with {partner.name}. Your lease-to-own agreement sets out who you contract with, the term, and when the car
          becomes yours.
        </li>
        <li>We do not currently charge late penalties. If that changes, it will be written into your contract before it applies to you.</li>
      </ul>

      <h2>Prices and payment</h2>
      <ul>
        <li>
          Prices are in Kenya shillings and <Fact value={vat} />.
        </li>
        <li>Payments are made by M-Pesa to the paybill and account number in your contract. Only pay to the numbers we give you in writing.</li>
        <li>Your contract sets out the deposit, how much of it is refundable and what may be deducted from it.</li>
      </ul>

      <h2>Investing</h2>
      <p>
        The investor information on this site describes how our investor agreements work. It is not an offer of securities, a guarantee or financial
        advice. Your daily amount, the minimum term, how you exit and what may be deducted are set only by the investor agreement you sign. Think about
        whether investing is right for you, and take independent advice if you need it.
      </p>

      <h2>Using this site</h2>
      <p>
        Please give true details in our forms and do not misuse the site, try to break its security or use it for anything unlawful. We may block access
        if you do.
      </p>

      <h2>Our content and other brands</h2>
      <p>
        The text, videos, photos and logo on this site belong to Joe Wa EV or are used with permission. Do not copy them for commercial use without
        asking us. The design and layout of this site are ours too.
      </p>
      <p>
        You may not scrape, crawl or copy this site with automated tools, or use its text, images, videos or design to train, prompt or build AI
        models, or to make a copy or close imitation of the site, without our written permission. This applies to people and to automated systems
        acting for them. Ordinary search engines may index the site to show it in search results.
      </p>
      <p>
        Uber, Bolt, Henrey, M-Pesa and {partner.name} are the names and marks of their owners. We mention them to describe our services, not
        to suggest that they endorse us, apart from our partnership with {partner.name}.
      </p>

      <h2>Our responsibility</h2>
      <p>
        We work to keep this site accurate and available, but we cannot promise it will always be error-free or online. We are not responsible for
        indirect loss caused by using it. Nothing in these terms limits any right you have, or any responsibility we have, under Kenyan law, including the
        Consumer Protection Act, 2012.
      </p>

      <h2>Kenyan law and disputes</h2>
      <p>
        These terms are governed by the laws of Kenya. If you have a complaint, please contact us first and we will try to resolve it with you. If we
        cannot, it may be taken to the Kenyan courts. You can also contact a relevant regulator at any time.
      </p>

      <h2>Changes</h2>
      <p>If we change these terms, we update them here and change the date at the top.</p>

      <h2>Contact us</h2>
      <ContactLines />
      <p>
        See also our <Link href="/privacy" className="font-semibold text-forest underline">privacy notice</Link>.
      </p>
    </LegalPage>
  );
}
