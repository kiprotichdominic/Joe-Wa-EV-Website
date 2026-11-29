import type { Metadata } from "next";

import { RentToOwnPage } from "@/components/rent-to-own/rent-to-own-page";
import { kes } from "@/lib/content";
import { rtoPlans } from "@/lib/rent-to-own";

const minRate = Math.min(...rtoPlans.map((p) => p.rate));

export const metadata: Metadata = {
  title: "Lease to own an EV for Uber and Bolt",
  description: `Drive an electric car for ride-hailing in Nairobi from KES ${kes(minRate)} a day and own it at the end of your contract. Sundays free, pay by M-Pesa. Apply in two minutes.`,
  alternates: { canonical: "/lease-to-own" },
  openGraph: { title: "Lease to own an EV · Joe Wa EV", url: "/lease-to-own" },
};

export default function Page() {
  return <RentToOwnPage />;
}
