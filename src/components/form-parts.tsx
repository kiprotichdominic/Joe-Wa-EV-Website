import Link from "next/link";

import { whatsappLink } from "@/lib/site";

export const inputClass =
  "min-h-[52px] w-full rounded-[14px] border-[1.5px] border-field bg-white px-4 text-base text-ink placeholder:text-muted focus:border-forest focus:shadow-[0_0_0_4px_rgba(46,125,10,0.14)] focus:outline-none aria-[invalid=true]:border-bad";

export function Field({
  label,
  error,
  hint,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`flex flex-col gap-2 text-[15px] font-medium ${className}`}>
      {label}
      {children}
      {error ? (
        <span className="text-sm font-normal text-bad">{error}</span>
      ) : (
        hint && <span className="text-sm font-normal text-muted">{hint}</span>
      )}
    </label>
  );
}

export function Choice({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <label
      className={`flex min-h-[52px] flex-1 basis-[120px] cursor-pointer items-center gap-2.5 rounded-[14px] border-[1.5px] px-4 text-[15px] ${checked ? "border-forest bg-tint" : "border-field bg-white"}`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={() => onChange(value)} className="size-[18px] accent-forest" />
      {children}
    </label>
  );
}

export function ChoiceGroup({ legend, children }: { legend: string; children: React.ReactNode }) {
  return (
    <fieldset className="m-0 border-0 p-0">
      <legend className="mb-2 text-[15px] font-medium">{legend}</legend>
      <div className="flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  );
}

// Bots fill every field; people never see this one. The API drops any lead that fills it.
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function Consent({
  checked,
  onChange,
  error,
  text = "I agree that Joe Wa EV may keep these details to contact me, as described in the",
  linkText = "privacy notice",
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
  text?: string;
  linkText?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-start gap-3 text-sm leading-normal text-ink-soft">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 accent-forest"
          aria-invalid={!!error}
        />
        <span>
          {text}{" "}
          <Link href="/privacy" target="_blank" className="font-medium text-forest underline">
            {linkText}
          </Link>
          .
        </span>
      </label>
      {error && <span className="text-sm text-bad">{error}</span>}
    </div>
  );
}

// Form-level error. When the leads API is missing or down, `whatsappText` turns it
// into a WhatsApp hand-off carrying what the person typed, so the lead isn't lost.
export function FormError({
  message,
  whatsappText,
  buttonLabel = "Send on WhatsApp",
}: {
  message: string;
  whatsappText?: string;
  buttonLabel?: string;
}) {
  if (!message) return null;
  return (
    <div role="alert" className="flex flex-col gap-3 rounded-xl bg-[#fbe7e2] px-4 py-3 text-sm text-bad">
      <p>{message}</p>
      {whatsappText && (
        <a
          href={whatsappLink(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center justify-center rounded-full bg-forest px-5 font-semibold text-white hover:bg-forest-hover"
        >
          {buttonLabel}
        </a>
      )}
    </div>
  );
}

// API field errors arrive as string[]; tolerate anything else.
export const toFieldErrors = (fields: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, Array.isArray(v) ? v.join(" ") : String(v)]));
