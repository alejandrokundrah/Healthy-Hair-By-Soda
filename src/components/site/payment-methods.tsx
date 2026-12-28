import { cn } from "@/lib/utils";

const wallets = [
  { name: "Orange Money", image: "orange-money" },
  { name: "Wave", image: "wave" },
];

// onDark: bare logos with white lettering, for the footers.
export function PaymentMethods({ className, onDark }: { className?: string; onDark?: boolean }) {
  const item = cn(
    "flex items-center",
    !onDark && "h-11 rounded-lg border border-border bg-white px-3 text-black",
  );
  return (
    <div className={cn("text-sm", className)}>
      <p className="font-semibold">Moyens de paiement</p>
      <ul className={cn("mt-3 flex flex-wrap items-center", onDark ? "gap-x-5 gap-y-3" : "gap-2")}>
        <li className={cn(item, "gap-2 text-xs font-semibold", onDark && "w-full")}>
          <img
            src="/images/cash-on-delivery.png"
            alt=""
            className={cn("w-auto", onDark ? "h-12" : "h-9")}
          />
          Paiement à la livraison
        </li>
        {wallets.map((wallet) => (
          <li key={wallet.name} className={item}>
            <img
              src={`/images/${wallet.image}${onDark ? "-light" : ""}.png`}
              alt={wallet.name}
              className="h-7 w-auto"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
