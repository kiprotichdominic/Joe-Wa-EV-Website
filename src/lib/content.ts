// Every figure here comes from the dashboard spec (evmanagmentdashboard/SPEC.md),
// so the website and the system never disagree. Plans are defaults; each
// contract can differ, so the site says "from".

export type PlanId = "Option B" | "Fast";

export type Plan = {
  id: PlanId;
  name: string;
  model: string; // car model shown on the homepage cards
  image?: string; // car photo in /public
  rate: number; // KES per billable day
  deposit: number; // KES
  charger: "Slow" | "Fast";
  rangeKm?: number; // km on a single full charge
  current?: boolean;
};

// Lease plans (/lease-a-vehicle). The id is the value the Leads API stores as preferred_plan.
// Rent-to-own has its own figures in rent-to-own.ts.
export const plans: Plan[] = [
  { id: "Option B", name: "Slow charge", model: "Henry 205", image: "/cars/henry-205.png", rate: 2900, deposit: 10000, charger: "Slow", rangeKm: 205, current: true },
  { id: "Fast", name: "Fast charge", model: "Henry 285", image: "/cars/henry-285.png", rate: 3800, deposit: 15000, charger: "Fast", rangeKm: 285 },
];

export const BILLABLE_DAYS_PER_WEEK = 6; // Sundays are not billed (§1.5)
export const TYPICAL_BILLABLE_DAYS_PER_MONTH = 26;

export const kes = (n: number) => n.toLocaleString("en-KE");

export type Step = { title: string; body: string };

export const driverSteps: Step[] = [
  { title: "Apply in two minutes", body: "Tell us your area, licence and preferred plan. We call you back." },
  { title: "Meet the team", body: "Bring your ID and licence. We walk you through the contract and plans." },
  { title: "Pay the deposit, get the keys", body: "The amount depends on your plan. Your car is released once it is paid." },
  { title: "Drive and pay daily", body: "Pay any day by M-Pesa to paybill 880100. Sundays are free." },
];

export const investorSteps: Step[] = [
  { title: "Register interest", body: "Leave your details and a good time to call. No commitment." },
  { title: "Choose a vehicle", body: "Fund a whole car or share one with co-investors. There is no minimum." },
  { title: "Sign your agreement", body: "Your daily amount, term and exit rules are written into your contract." },
  { title: "Get paid every Wednesday", body: "For every billable day, whether or not the driver paid. Statement in your portal." },
];

export type Faq = { q: string; a: string };

export const driverFaqs: Faq[] = [
  {
    q: "How much does it cost to drive?",
    a: "Leasing starts from KES 2,900 a day for the slow-charge 205, with a KES 10,000 deposit. The fast-charge 285 is KES 3,800 a day with a KES 15,000 deposit. You are billed Monday to Saturday; Sundays and public holidays are free.",
  },
  {
    q: "How do I pay?",
    a: "By M-Pesa, any day, to paybill 880100 with account 697628# followed by your car registration. You get an SMS receipt every time.",
  },
  {
    q: "What happens if I fall behind?",
    a: "There are no late penalties. We send an SMS reminder after one day, and our team calls you after two days to agree a way forward.",
  },
  {
    q: "Can I pay for several days at once?",
    a: "Yes. Any amount clears your oldest unpaid day first, and anything extra is credit for the days ahead.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes. The new daily rate starts from the day you switch, and you top up your deposit to the new plan's amount.",
  },
  {
    q: "Do I get my deposit back?",
    a: "The refundable part of your deposit is written in your contract. Any unpaid days and agreed deductions come off it first.",
  },
];

export const investorFaqs: Faq[] = [
  {
    q: "What is a billable day?",
    a: "Every day a driver is leasing your vehicle, except Sundays and public holidays. You earn for each one, whether or not the driver paid.",
  },
  {
    q: "How is my daily amount set?",
    a: "It is written in your signed agreement and only changes through a new signed agreement. Past days are never recalculated.",
  },
  {
    q: "What happens if the car is in the garage?",
    a: "Your share of any repair cost is deducted from that week's payout, with the receipts in your investor portal.",
  },
  {
    q: "Can I leave early?",
    a: "Not in the first six months. After that, give one month's written notice and your full contribution is refunded. If you co-invest, all investors on that vehicle exit together.",
  },
  {
    q: "How do I see what I've earned?",
    a: "Log in to the investor portal to see each vehicle, its billable days, any deductions and your next Wednesday payout.",
  },
];
