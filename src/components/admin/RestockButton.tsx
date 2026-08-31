"use client";

import { useState, useTransition } from "react";
import { PackagePlus, Loader2 } from "lucide-react";

export function RestockButton({
  productId,
  action,
}: {
  productId: string;
  action: (id: string, quantity: number) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(10);
  const [isPending, startTransition] = useTransition();

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs text-muted hover:text-foreground"
      >
        <PackagePlus size={13} />
        Réapprovisionner
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        min={1}
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="w-16 rounded-lg border border-border bg-background px-2 py-1.5 text-xs"
      />
      <button
        onClick={() =>
          startTransition(async () => {
            await action(productId, quantity);
            setOpen(false);
          })
        }
        disabled={isPending}
        className="flex items-center gap-1 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-background disabled:opacity-50"
      >
        {isPending && <Loader2 className="animate-spin" size={12} />}
        Ajouter
      </button>
      <button
        onClick={() => setOpen(false)}
        className="text-xs text-subtle hover:text-foreground"
      >
        Annuler
      </button>
    </div>
  );
}
