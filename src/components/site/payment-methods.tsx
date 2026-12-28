import { Banknote } from "lucide-react";
import { cn } from "@/lib/utils";

const wallets = [
  { name: "Orange Money", image: "/images/orange-money.png" },
  { name: "Wave", image: "/images/wave.png" },
];

export function PaymentMethods({ className }: { className?: string }) {
  return (
    <div className={cn("text-sm", className)}>
      <p className="font-semibold">Moyens de paiement</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        <li className="flex h-11 items-center gap-2 rounded-lg border border-border bg-white px-3 text-xs font-semibold text-black">
          <Banknote className="h-5 w-5 text-green-700" aria-hidden="true" />
          Paiement à la livraison
        </li>
        {wallets.map((wallet) => (
          <li
            key={wallet.name}
            className="flex h-11 items-center rounded-lg border border-border bg-white px-3"
          >
            <img src={wallet.image} alt={wallet.name} className="h-7 w-auto" />
          </li>
        ))}
      </ul>
    </div>
  );
}
