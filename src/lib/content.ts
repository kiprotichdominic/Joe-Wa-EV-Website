// Every figure here comes from the dashboard spec (evmanagmentdashboard/SPEC.md),
// so the website and the system never disagree. Plans are defaults; each
// contract can differ, so the site says "from".

export type PlanId = "Option B" | "Option A" | "Fast";

export type Plan = {
  id: PlanId;
  name: string;
  rate: number; // KES per billable day
  deposit: number; // KES
  charger: "Slow" | "Fast";
  current?: boolean;
};

// SPEC §1.4. The id is the value the Leads API stores as preferred_plan.
export const plans: Plan[] = [
  { id: "Option B", name: "Option B", rate: 2900, deposit: 10000, charger: "Slow", current: true },
  { id: "Option A", name: "Option A", rate: 3000, deposit: 6000, charger: "Slow" },
  { id: "Fast", name: "Fast charge", rate: 3800, deposit: 15000, charger: "Fast" },
];

export const BILLABLE_DAYS_PER_WEEK = 6; // Sundays are not billed (§1.5)
export const TYPICAL_BILLABLE_DAYS_PER_MONTH = 26;

export const kes = (n: number) => n.toLocaleString("en-KE");

export type Step = { title: string; body: string };

export const driverSteps: Step[] = [
  { title: "Apply in two minutes", body: "Tell us your area, licence and preferred plan. We call you back." },
  { title: "Meet the team", body: "Bring your ID and licence. We walk you through the contract and plans." },
  { title: "Pay the deposit, get the keys", body: "From KES 6,000 depending on plan. Your car is released once it is paid." },
  { title: "Drive and pay daily", body: "Pay any day by M-Pesa in the app or paybill. Sundays are free." },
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
    a: "From KES 2,900 a day on the current plan, with a KES 10,000 deposit. A fast-charge car is KES 3,800 a day. You are billed Monday to Saturday; Sundays and public holidays are free.",
  },
  {
    q: "How do I pay?",
    a: "By M-Pesa, any day: in the Joe Wa EV driver app, or to paybill 880100 with account 697628# followed by your car registration. You get an SMS receipt every time.",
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
