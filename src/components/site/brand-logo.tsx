import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg aria-hidden="true" viewBox="0 0 44 44" className="h-9 w-9 shrink-0" fill="none">
        <path
          d="M8 35C19 29 18 12 34 7C26 14 31 24 20 31C16 34 12 35 8 35Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13 30C23 25 20 14 30 10M20 26C15 22 15 17 17 13M25 19C30 20 34 18 37 15"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" />
        <circle cx="34" cy="30" r="1.2" fill="currentColor" />
        <circle cx="30" cy="35" r="0.9" fill="currentColor" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.06em]">
          HAIR TRIGGER
        </span>
        <span className="mt-1 text-[0.48rem] font-semibold tracking-[0.42em]">PROFESSIONAL</span>
      </span>
    </span>
  );
}
