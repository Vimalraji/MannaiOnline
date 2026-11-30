import { cn } from "@/lib/utils";

/**
 * Sri Balamurugan brand mark: a home roof sheltering a sofa, drawn inline so it
 * stays crisp at every size and needs no network request. The same artwork is
 * published as /brand/sri-balamurugan-mark.svg (favicon) and
 * /brand/sri-balamurugan-logo.png (invoices).
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("shrink-0", className)} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#0E3B43" />
      <path
        d="M10 31 32 12l22 19"
        fill="none"
        stroke="#F97316"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20" y="30" width="24" height="9" rx="3" fill="#FFFFFF" />
      <rect x="15" y="34" width="7" height="13" rx="3" fill="#FFFFFF" />
      <rect x="42" y="34" width="7" height="13" rx="3" fill="#FFFFFF" />
      <rect x="20" y="39" width="24" height="8" rx="2" fill="#FDE6D3" />
      <rect x="18" y="47" width="3" height="5" rx="1" fill="#F97316" />
      <rect x="43" y="47" width="3" height="5" rx="1" fill="#F97316" />
    </svg>
  );
}

/** Official branding: home mark on the left, company name and tagline on the right. */
export function BrandLogo({
  className,
  compact = false,
  size = "default",
  tone = "brand",
}: {
  className?: string;
  compact?: boolean;
  size?: "default" | "small";
  /** "inherit" follows the surrounding text colour (e.g. the admin sidebar in dark mode). */
  tone?: "brand" | "inherit";
}) {
  const small = size === "small";
  const inherit = tone === "inherit";

  return (
    <span
      className={cn("flex items-center gap-2", className)}
      role="img"
      aria-label="Sri Balamurugan Home Appliances & Furniture"
    >
      <BrandMark className={small || compact ? "size-9" : "size-10 sm:size-11 md:size-12"} />
      {compact ? null : (
        <span className="flex min-w-0 flex-col leading-none" aria-hidden="true">
          <span
            className={cn(
              "font-display font-bold tracking-tight whitespace-nowrap",
              inherit ? "text-current" : "text-[#0E3B43]",
              small ? "text-sm" : "text-base sm:text-lg md:text-xl",
            )}
          >
            Sri Balamurugan
          </span>
          <span
            className={cn(
              "mt-1 font-semibold tracking-[0.14em] whitespace-nowrap uppercase",
              inherit ? "text-primary" : "text-[#C2410C]",
              small ? "text-[7px]" : "text-[7px] sm:text-[8px] md:text-[9px]",
            )}
          >
            Home Appliances &amp; Furniture
          </span>
        </span>
      )}
    </span>
  );
}
