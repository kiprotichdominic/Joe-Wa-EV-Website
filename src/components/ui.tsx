import Image from "next/image";
import Link from "next/link";

type Variant = "primary" | "outline" | "outline-light" | "forest";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-volt text-night hover:bg-volt-hover",
  forest: "bg-forest text-white hover:bg-forest-hover",
  outline: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border-[1.5px] border-white/40 text-white hover:bg-white hover:text-night",
};

const sizes: Record<Size, string> = {
  md: "min-h-12 px-6 text-base",
  lg: "min-h-14 px-7 text-[17px]",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors ${variants[variant]} ${sizes[size]} ${extra}`;
}

export function Container({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <span className={`text-sm font-semibold tracking-[0.08em] uppercase ${onDark ? "text-volt" : "text-forest"}`}>
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  onDark = false,
  className = "",
  as: Tag = "h2",
  rule = false,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  onDark?: boolean;
  className?: string;
  as?: "h1" | "h2";
  rule?: boolean; // short volt bar under the title
}) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {eyebrow && <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>}
      <Tag className="display text-[34px] leading-[1.02] sm:text-5xl">{title}</Tag>
      {rule && <span aria-hidden className="mt-1 h-1 w-16 rounded-full bg-volt" />}
    </div>
  );
}

const LOGO_RATIO = 1023 / 365;

// Width is set explicitly from the logo's ratio: with `width: auto` a flex
// column stretches the image to its full width and flattens the logo.
export function Logo({ height = 56 }: { height?: number }) {
  return (
    <Image
      src="/logo.png"
      alt="Joe Wa EV"
      width={1023}
      height={365}
      priority
      className="block shrink-0 object-contain"
      style={{ height, width: Math.round(height * LOGO_RATIO) }}
    />
  );
}

export function Chip({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <span
      className={`rounded-full px-3.5 py-2 text-sm ${onDark ? "border border-white/20 bg-white/10" : "border border-line bg-paper"}`}
    >
      {children}
    </span>
  );
}

export function TextLink({ href, children, onDark = false }: { href: string; children: React.ReactNode; onDark?: boolean }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline ${onDark ? "text-volt" : "text-forest"}`}
    >
      {children}
    </Link>
  );
}
