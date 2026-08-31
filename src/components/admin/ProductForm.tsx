"use client";

import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ActionState } from "@/app/admin/(dashboard)/products/actions";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-subtle focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-colors";

const labelClass = "mb-1.5 block text-xs text-muted";

interface ProductData {
  name: string;
  sku: string;
  costPrice: number;
  sellPrice: number;
  stock: number;
  unit: string;
  lowStockThreshold: number;
  categoryId: string;
}

export function ProductForm({
  action,
  product,
  categories,
}: {
  action: (prevState: ActionState, formData: FormData) => Promise<ActionState>;
  product?: ProductData;
  categories: { id: string; name: string }[];
}) {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <form action={formAction} className="max-w-2xl space-y-6">
      {state.error && (
        <p className="rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-400">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Nom *</label>
          <input name="name" required defaultValue={product?.name} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Référence (SKU) *</label>
          <input
            name="sku"
            required
            defaultValue={product?.sku}
            className={cn(inputClass, "font-mono")}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Catégorie *</label>
          <select
            name="categoryId"
            required
            defaultValue={product?.categoryId ?? ""}
            className={cn(inputClass, "appearance-none")}
          >
            <option value="" disabled>
              Choisir…
            </option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass}>Unité</label>
          <input
            name="unit"
            placeholder="unité, kg, litre…"
            defaultValue={product?.unit ?? "unité"}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Prix d&apos;achat (DA) *</label>
          <input
            type="number"
            name="costPrice"
            required
            min={0}
            defaultValue={product?.costPrice}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Prix de vente (DA) *</label>
          <input
            type="number"
            name="sellPrice"
            required
            min={0}
            defaultValue={product?.sellPrice}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Stock initial *</label>
          <input
            type="number"
            name="stock"
            min={0}
            defaultValue={product?.stock ?? 0}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Seuil de stock faible</label>
          <input
            type="number"
            name="lowStockThreshold"
            min={0}
            defaultValue={product?.lowStockThreshold ?? 5}
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background disabled:opacity-50"
      >
        {isPending && <Loader2 className="animate-spin" size={16} />}
        {product ? "Enregistrer" : "Créer le produit"}
      </button>
    </form>
  );
}
