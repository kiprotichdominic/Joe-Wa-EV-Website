// Rent-to-own campaign page (/lease-to-own), reached mostly by QR code from flyers.
// Rent-to-own rates and deposits differ from the lease plans on /lease-a-vehicle.
// Swahili should be checked by a native speaker before print runs.

import type { Lang } from "@/components/drive/driver-form-copy";

import { kes, type Faq, type Plan, type Step } from "./content";
import { site } from "./site";

// TODO(Joe Wa EV): fill in the confirmed ownership terms. While `termMonths` is
// null the page shows general wording and no numbers it can't back up.
export const ownership: {
  termMonths: number | null;
  // Extra confirmed terms, one line each (e.g. transfer of logbook, early buy-out).
  terms: Record<Lang, string[]>;
} = {
  termMonths: null,
  terms: { en: [], sw: [] },
};

// The id is the value the Leads API stores as preferred_plan.
export const rtoPlans: Plan[] = [
  { id: "Option B", name: "Slow charger", model: "Henry 205", image: "/cars/henry-205.png", rate: 3000, deposit: 50000, charger: "Slow", rangeKm: 205, current: true },
  { id: "Fast", name: "Fast charger", model: "Henry 285", image: "/cars/henry-285.png", rate: 3900, deposit: 50000, charger: "Fast", rangeKm: 285 },
];

export const minRate = Math.min(...rtoPlans.map((p) => p.rate));
const minDeposit = Math.min(...rtoPlans.map((p) => p.deposit));

type Info = { title: string; items: string[] };

type Copy = {
  langName: string;
  eyebrow: string;
  title: [string, string]; // second part is highlighted
  tagline: string;
  facts: { value: string; label: string }[];
  apply: string;
  whatsapp: string;
  whatsappText: string;
  partner: string;
  ownTitle: string;
  ownEyebrow: string;
  ownBody: (months: number | null) => string;
  ownPoints: string[];
  plansEyebrow: string;
  plansTitle: string;
  plansNote: string;
  deposit: string;
  rangeCaption: string;
  chargeType: Record<"Slow" | "Fast", string>;
  perDay: string;
  perWeek: string;
  currentOffer: string;
  choose: string;
  chosen: string;
  stepsEyebrow: string;
  stepsTitle: string;
  steps: Step[];
  info: Info[];
  formEyebrow: string;
  formTitle: string;
  formBody: string;
  faqTitle: string;
  faqs: Faq[];
};

export const rentToOwnCopy: Record<Lang, Copy> = {
  en: {
    langName: "English",
    eyebrow: "Lease to own · Nairobi",
    title: ["Join the Henry Lease-to-Own Programme", "Today."],
    tagline: "Every payment takes you to ownership.",
    facts: [
      { value: `KES ${kes(minRate)}`, label: "Daily rate from" },
      { value: `KES ${kes(minDeposit)}`, label: "Deposit from" },
      { value: "Free", label: "On Sundays" },
    ],
    apply: "Apply now",
    whatsapp: "WhatsApp us",
    whatsappText: "Hi Joe Wa EV, I saw your lease-to-own offer and I'd like to drive.",
    partner: "In partnership with",
    ownEyebrow: "Lease to own",
    ownTitle: "Drive it daily. Own it at the end.",
    ownBody: (months) =>
      months
        ? `Keep up your daily payments for ${months} months and the car is yours.`
        : "Pay daily on your plan and, when your contract is complete, the car is yours. We explain the full ownership terms before you sign.",
    ownPoints: [
      "The same daily plans, paid the same way by M-Pesa",
      "Pay a day at a time or a week ahead; extra becomes credit",
      "Your terms are written in your signed contract",
    ],
    plansEyebrow: "Plans",
    plansTitle: "Pick the plan that fits you.",
    plansNote: "Rates and deposits are confirmed in your signed contract. Part of the deposit is refundable, as set in your contract.",
    deposit: "Deposit",
    rangeCaption: "km per single charge",
    chargeType: { Slow: "Slow charge", Fast: "Fast charge" },
    perDay: "KES / day",
    perWeek: "Per week (6 days)",
    currentOffer: "Current offer",
    choose: "Choose this plan",
    chosen: "Selected",
    stepsEyebrow: "How it works",
    stepsTitle: "From flyer to keys in four steps.",
    steps: [
      { title: "Apply in two minutes", body: "Fill the form below. We call you back within one working day." },
      { title: "Meet the team", body: "Bring your ID and licence. We walk you through the contract and ownership terms." },
      { title: "Pay the deposit, get the keys", body: `From KES ${kes(minDeposit)} depending on plan. Your car is released once it is paid.` },
      { title: "Drive, pay daily, own it", body: `Pay any day by M-Pesa to paybill ${site.rentToOwnPaybill}. Sundays are free.` },
    ],
    info: [
      { title: "What you need", items: ["Valid Kenyan driving licence", "National ID", "A ride-hailing account", "The deposit for your plan"] },
      {
        title: "How paying works",
        items: [
          `Pay by M-Pesa to paybill ${site.rentToOwnPaybill}`,
          `Account number ${site.rentToOwnAccount}`,
          "Each payment clears your oldest day first",
          "SMS receipt with your paid-up-to date",
        ],
      },
      { title: "If you fall behind", items: ["No late penalties", "An SMS reminder after one day", "A call from our team after two days", "We agree a way forward together"] },
    ],
    formEyebrow: "Apply",
    formTitle: "Two minutes. Then we call you.",
    formBody: "We call back within one working day to talk through plans, the deposit, ownership and your start date.",
    faqTitle: "Driver questions.",
    faqs: [
      {
        q: "When does the car become mine?",
        a: "When your lease-to-own contract is complete. The exact length and terms are written in your contract, and we go through them with you before you sign.",
      },
      {
        q: "How much does it cost to drive?",
        a: `From KES ${kes(minRate)} a day, with a deposit from KES ${kes(minDeposit)}. You are billed Monday to Saturday; Sundays and public holidays are free.`,
      },
      {
        q: "How do I pay?",
        a: `By M-Pesa, any day, to paybill ${site.rentToOwnPaybill} with account number ${site.rentToOwnAccount}. You get an SMS receipt every time.`,
      },
      {
        q: "What happens if I fall behind?",
        a: "There are no late penalties. We send an SMS reminder after one day, and our team calls you after two days to agree a way forward.",
      },
      {
        q: "Do I get my deposit back?",
        a: "The refundable part of your deposit is written in your contract. Any unpaid days and agreed deductions come off it first.",
      },
    ],
  },
  sw: {
    langName: "Kiswahili",
    eyebrow: "Kodisha hadi umiliki · Nairobi",
    title: ["Jiunge na Mpango wa Henry wa Kodisha hadi Umiliki", "Leo."],
    tagline: "Kila malipo yanakusogeza karibu na umiliki.",
    facts: [
      { value: `KES ${kes(minRate)}`, label: "Kwa siku, kuanzia" },
      { value: `KES ${kes(minDeposit)}`, label: "Amana, kuanzia" },
      { value: "Bure", label: "Jumapili" },
    ],
    apply: "Tuma maombi sasa",
    whatsapp: "Tuandikie WhatsApp",
    whatsappText: "Habari Joe Wa EV, nimeona ofa yenu ya kodisha hadi umiliki na ningependa kuendesha.",
    partner: "Kwa ushirikiano na",
    ownEyebrow: "Kodisha hadi umiliki",
    ownTitle: "Iendeshe kila siku. Imiliki mwishoni.",
    ownBody: (months) =>
      months
        ? `Endelea kulipa kila siku kwa miezi ${months} na gari litakuwa lako.`
        : "Lipa kila siku kwa mpango wako na, mkataba wako ukikamilika, gari ni lako. Tunakueleza masharti yote ya umiliki kabla ya kusaini.",
    ownPoints: [
      "Mipango ile ile ya kila siku, unalipa kwa M-Pesa vile vile",
      "Lipa siku moja moja au wiki mbele; ziada inakuwa salio",
      "Masharti yako yameandikwa kwenye mkataba unaosaini",
    ],
    plansEyebrow: "Mipango",
    plansTitle: "Chagua mpango unaokufaa.",
    plansNote: "Bei na amana huthibitishwa kwenye mkataba unaosaini. Sehemu ya amana inarudishwa, kama ilivyoandikwa kwenye mkataba.",
    deposit: "Amana",
    rangeCaption: "km kwa chaji moja",
    chargeType: { Slow: "Chaji ya kawaida", Fast: "Chaji ya haraka" },
    perDay: "KES / siku",
    perWeek: "Kwa wiki (siku 6)",
    currentOffer: "Ofa ya sasa",
    choose: "Chagua mpango huu",
    chosen: "Umechagua",
    stepsEyebrow: "Jinsi inavyofanya kazi",
    stepsTitle: "Kutoka tangazo hadi funguo kwa hatua nne.",
    steps: [
      { title: "Tuma maombi kwa dakika mbili", body: "Jaza fomu hapa chini. Tutakupigia ndani ya siku moja ya kazi." },
      { title: "Kutana na timu yetu", body: "Leta kitambulisho na leseni. Tutakueleza mkataba na masharti ya umiliki." },
      { title: "Lipa amana, pokea funguo", body: `Kuanzia KES ${kes(minDeposit)} kulingana na mpango. Gari linatolewa amana ikishalipwa.` },
      { title: "Endesha, lipa kila siku, imiliki", body: `Lipa siku yoyote kwa M-Pesa kupitia paybill ${site.rentToOwnPaybill}. Jumapili ni bure.` },
    ],
    info: [
      { title: "Unachohitaji", items: ["Leseni halali ya udereva ya Kenya", "Kitambulisho cha taifa", "Akaunti ya Uber au Bolt", "Amana ya mpango wako"] },
      {
        title: "Jinsi ya kulipa",
        items: [
          `Lipa kwa M-Pesa kupitia paybill ${site.rentToOwnPaybill}`,
          `Namba ya akaunti ${site.rentToOwnAccount}`,
          "Kila malipo yanalipa siku yako ya zamani zaidi kwanza",
          "Risiti ya SMS na tarehe uliyolipia hadi",
        ],
      },
      {
        title: "Ukichelewa kulipa",
        items: ["Hakuna faini za kuchelewa", "Ujumbe wa SMS baada ya siku moja", "Simu kutoka kwa timu yetu baada ya siku mbili", "Tunakubaliana njia ya kusonga mbele pamoja"],
      },
    ],
    formEyebrow: "Tuma maombi",
    formTitle: "Dakika mbili. Kisha tunakupigia.",
    formBody: "Tutakupigia ndani ya siku moja ya kazi kuzungumzia mipango, amana, umiliki na tarehe ya kuanza.",
    faqTitle: "Maswali ya madereva.",
    faqs: [
      {
        q: "Gari litakuwa langu lini?",
        a: "Mkataba wako wa kodisha hadi umiliki ukikamilika. Muda kamili na masharti yameandikwa kwenye mkataba, na tunayapitia pamoja nawe kabla ya kusaini.",
      },
      {
        q: "Inagharimu kiasi gani kuendesha?",
        a: `Kuanzia KES ${kes(minRate)} kwa siku, na amana kuanzia KES ${kes(minDeposit)}. Unalipishwa Jumatatu hadi Jumamosi; Jumapili na sikukuu za umma ni bure.`,
      },
      {
        q: "Nalipaje?",
        a: `Kwa M-Pesa, siku yoyote, kupitia paybill ${site.rentToOwnPaybill} na namba ya akaunti ${site.rentToOwnAccount}. Unapata risiti ya SMS kila mara.`,
      },
      {
        q: "Nini kinatokea nikichelewa kulipa?",
        a: "Hakuna faini za kuchelewa. Tunakutumia SMS baada ya siku moja, na timu yetu inakupigia baada ya siku mbili ili tukubaliane njia ya kusonga mbele.",
      },
      {
        q: "Nitarudishiwa amana yangu?",
        a: "Sehemu ya amana inayorudishwa imeandikwa kwenye mkataba wako. Siku ambazo hazijalipwa na makato yaliyokubaliwa hutolewa kwanza.",
      },
    ],
  },
};
