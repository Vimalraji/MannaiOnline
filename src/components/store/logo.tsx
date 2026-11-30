import Image from "next/image";

import { cn } from "@/lib/utils";

/** Full Sri Balamurugan logo (mark + name + tagline) as an image, used on printable invoices. */
export function Logo({
  light = false,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <Image
      src="/brand/sri-balamurugan-logo.png"
      alt="Sri Balamurugan Home Appliances & Furniture"
      width={1400}
      height={320}
      preload={!light}
      className={cn("object-contain", light ? "h-20 w-20" : "h-14 w-14", className)}
    />
  );
}
