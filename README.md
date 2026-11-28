# Joe Wa EV · Website

The public marketing site: driver and investor sign-ups that land in the dashboard's Leads board. The design canvas and the PRD live in claude.ai; every price and rule on the site comes from the dashboard spec (`../evmanagmentdashboard/SPEC.md`).

## Run it

```sh
cp .env.example .env.local   # set LEADS_API_URL to the dashboard API
pnpm install
pnpm dev                      # http://localhost:3001
```

Don't run `pnpm build` while `pnpm dev` is running: both write to `.next` and break each other. Stop dev first, or restart it after a build.

Checks: `pnpm typecheck && pnpm lint && pnpm build`.

## How leads flow

The forms post to this site's own `/api/leads`, which forwards to `{LEADS_API_URL}/public/leads` on the dashboard API. The browser never sees the API address, so no CORS is needed. The API validates the fields, requires consent, rate-limits by IP and drops honeypot submissions. Configure the API to trust the website's `X-Forwarded-For` header, or every lead looks like it came from one IP.

Without `LEADS_API_URL`, the forms show "Applications are not open yet. Please call or WhatsApp us."

## Where things are

| What | Where |
| --- | --- |
| Plans, FAQs, steps | `src/lib/content.ts` (from SPEC §1.3 to §1.6) |
| Phone, WhatsApp, email, paybill | `src/lib/site.ts`. **The contact details are placeholders until confirmed** |
| Brand colours and fonts | `src/app/globals.css` (`@theme`) |
| Lead forms | `src/components/drive/driver-form.tsx`, `src/components/invest/investor-form.tsx` |
| Videos | `public/joe_wa_ev_video*.mp4` (full, with sound) plus `*-preview.mp4` loops and `*-poster.jpg` |

## Videos

Each video shows a short silent loop (300 to 600 KB) and loads the full video with sound only when someone taps "Watch with sound". There is no autoplay for visitors with reduced motion or data saver turned on. To change a loop, re-cut it, for example:

```sh
ffmpeg -ss 12 -t 8 -i public/joe_wa_ev_video.mp4 -an -vf "scale=432:-2,fps=24" -c:v libx264 -crf 30 -pix_fmt yuv420p -movflags +faststart public/hero-preview.mp4
```

## Analytics

`src/lib/track.ts` sends the PRD's events (`plan_selected`, `driver_form_start`, `driver_form_submit`, `investor_form_submit`, `whatsapp_click`, `video_play`) to Plausible if its script is on the page, and does nothing otherwise.

## Before launch

- Real phone, WhatsApp, email and address in `src/lib/site.ts`
- Final privacy notice (same version as the dashboard's)
- Domain in `NEXT_PUBLIC_SITE_URL`, and `NEXT_PUBLIC_APP_URL` pointing at the driver app
- Photos for the About page, and permission from the people in the videos

## When the driver app launches

The site launches before the driver app, so it tells drivers to pay by paybill only and doesn't mention the app. When the app is live:

- Set `NEXT_PUBLIC_APP_URL` in production. This turns on the footer's "Driver app", "Investor log in" and "Or pay in the driver app" links, and the investor portal log-in on `/invest`. Leave it unset until then (`.env.example` sets it to localhost for development only).
- Add "pay in the driver app with your M-Pesa PIN" back to the "How paying works" lists in `src/app/drive/page.tsx` and `src/lib/rent-to-own.ts` (English and Swahili).
- Mention the app again in the payment step and payment FAQ in `src/lib/content.ts` and `src/lib/rent-to-own.ts`, and in the intro on `src/app/contact/page.tsx`.
- `PhoneMock` in `src/components/sections.tsx` is an app screen mock-up, unused for now. It can go on `/drive` once the real app looks like it.
