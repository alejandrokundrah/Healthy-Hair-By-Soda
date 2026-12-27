import { cn } from "@/lib/utils";
import sodaLogo from "@/assets/soda-logo.png.asset.json";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <img
        src={sodaLogo.url}
        alt="Hair By Soda"
        width={1723}
        height={529}
        className="h-auto w-40 object-contain sm:w-48"
      />
    </span>
  );
}
