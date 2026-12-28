import { cn } from "@/lib/utils";

const wallets = [
  { name: "Orange Money", image: "orange-money" },
  { name: "Wave", image: "wave" },
];

export function PaymentMethods({ className }: { className?: string }) {
  return (
    <div className={cn("text-sm", className)}>
      <p className="font-semibold">Moyens de paiement</p>
      <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3">
        <li className="flex w-full items-center gap-2 text-xs font-semibold">
          <img src="/images/cash-on-delivery.png" alt="" className="h-10 w-auto" />
          Paiement à la livraison
        </li>
        {wallets.map((wallet) => (
          <li key={wallet.name}>
            <img src={`/images/${wallet.image}.png`} alt={wallet.name} className="h-7 w-auto" />
          </li>
        ))}
      </ul>
    </div>
  );
}
