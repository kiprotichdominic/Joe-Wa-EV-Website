// Makes print-ready QR codes for the rent-to-own page.
//
//   pnpm qr kasarani stage-ruaka                 -> qr/rent-to-own-kasarani.{svg,png}, ...
//   pnpm qr kasarani --lang sw                   -> opens the page in Swahili
//   SITE_URL=https://joewaev.co.ke pnpm qr flyer  -> sets the domain (defaults to NEXT_PUBLIC_SITE_URL)
//
// Each tag becomes ?src=<tag>, so analytics and WhatsApp hand-offs show which flyer a driver scanned.
import { mkdirSync } from "node:fs";
import QRCode from "qrcode";

const args = process.argv.slice(2);
const langIdx = args.indexOf("--lang");
const lang = langIdx >= 0 ? args.splice(langIdx, 2)[1] : null;
const tags = args.length ? args : ["flyer"];

const base = (process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/$/, "");
if (!base || base.includes("localhost")) {
  console.error("Set SITE_URL to the live domain, e.g. SITE_URL=https://joewaev.co.ke pnpm qr kasarani");
  process.exit(1);
}

mkdirSync("qr", { recursive: true });
const opts = { errorCorrectionLevel: "M", margin: 2, color: { dark: "#000000", light: "#ffffff" } };

for (const raw of tags) {
  const tag = raw.toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40);
  const url = `${base}/rent-to-own?src=${tag}${lang ? `&lang=${lang}` : ""}`;
  const name = `qr/rent-to-own-${tag}${lang ? `-${lang}` : ""}`;
  await QRCode.toFile(`${name}.svg`, url, { ...opts, type: "svg" });
  await QRCode.toFile(`${name}.png`, url, { ...opts, width: 1200 });
  console.log(`${name}.{svg,png}  ->  ${url}`);
}
