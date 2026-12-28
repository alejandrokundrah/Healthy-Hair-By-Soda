import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useShop } from "@/components/site/shop-context";
import { getCartSubtotal } from "@/lib/cart";
import { buildOrderUrl } from "@/lib/order";
import { formatPrice, products } from "@/lib/products";
import { cn } from "@/lib/utils";

const options = [
  { name: "Paiement à la livraison", image: "cash-on-delivery" },
  { name: "Orange Money", image: "orange-money" },
  { name: "Wave", image: "wave" },
];

export function OrderDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { cart } = useShop();
  const [payment, setPayment] = useState("Paiement à la livraison");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const complete = name.trim() !== "" && address.trim() !== "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-md overflow-y-auto rounded-none">
        <DialogHeader>
          <DialogTitle className="font-display text-3xl text-primary">Votre commande</DialogTitle>
          <DialogDescription className="leading-6">
            Choisissez un moyen de paiement, puis envoyez-nous votre commande sur WhatsApp. Nous
            confirmons les prix, la livraison et le paiement avec vous.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <label className="block text-sm font-semibold">
            Nom complet
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              required
              className="mt-1 h-11 bg-white text-base font-normal text-black"
            />
          </label>
          <label className="block text-sm font-semibold">
            Adresse de livraison
            <Textarea
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              autoComplete="street-address"
              placeholder="Quartier, rue, ville"
              required
              rows={2}
              className="mt-1 bg-white text-base font-normal text-black"
            />
          </label>
        </div>
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-semibold">Moyen de paiement</legend>
          {options.map((option) => (
            <label
              key={option.name}
              className={cn(
                "flex h-14 cursor-pointer items-center gap-3 rounded-none border bg-white px-4 text-sm font-semibold text-black",
                payment === option.name ? "border-primary ring-1 ring-primary" : "border-border",
              )}
            >
              <input
                type="radio"
                name="payment"
                value={option.name}
                checked={payment === option.name}
                onChange={() => setPayment(option.name)}
                className="accent-primary"
              />
              <img src={`/images/${option.image}.png`} alt="" className="h-8 w-auto" />
              <span className={cn(option.image !== "cash-on-delivery" && "sr-only")}>
                {option.name}
              </span>
            </label>
          ))}
        </fieldset>
        <p className="flex justify-between rounded-none bg-secondary p-4 text-sm">
          <span>Sous-total</span>
          <strong>{formatPrice(getCartSubtotal(cart, products))}</strong>
        </p>
        {cart.length > 0 && complete ? (
          <Button asChild className="rounded-none">
            <a
              href={buildOrderUrl(cart, payment, { name, address })}
              target="_blank"
              rel="noreferrer"
            >
              Commander sur WhatsApp
            </a>
          </Button>
        ) : (
          <>
            <Button disabled className="rounded-none">
              {cart.length > 0 ? "Commander sur WhatsApp" : "Votre panier est vide"}
            </Button>
            {cart.length > 0 && (
              <p className="text-center text-xs text-muted-foreground">
                Ajoutez votre nom et votre adresse pour commander.
              </p>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
