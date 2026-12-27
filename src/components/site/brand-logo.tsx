import { cn } from "@/lib/utils";

const sodaLogo = "/images/soda-logo.png";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src={sodaLogo}
        alt="Hair By Soda"
        width={1723}
        height={529}
        className="h-auto w-40 object-contain sm:w-48"
      />
    </span>
  );
}
