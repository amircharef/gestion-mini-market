"use client";

import { useMemo, useState, useTransition } from "react";
import { Search, Plus, Minus, Trash2, CheckCircle2, Loader2 } from "lucide-react";
import { recordSale } from "@/app/admin/(dashboard)/pos/actions";
import { formatDA, cn } from "@/lib/utils";

interface ProductData {
  id: string;
  name: string;
  sku: string;
  sellPrice: number;
  stock: number;
  unit: string;
  category: { id: string; name: string };
}

export function PosScreen({
  products,
  categories,
}: {
  products: ProductData[];
  categories: { id: string; name: string }[];
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ saleId: string; total: number } | null>(null);

  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  const filtered = products.filter((p) => {
    const matchesCategory = activeCategory === "all" || p.category.id === activeCategory;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartEntries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const total = cartEntries.reduce((sum, [id, qty]) => sum + (byId.get(id)?.sellPrice ?? 0) * qty, 0);
  const itemCount = cartEntries.reduce((sum, [, qty]) => sum + qty, 0);

  function setQuantity(productId: string, quantity: number) {
    const product = byId.get(productId);
    if (!product) return;
    setCart((c) => ({ ...c, [productId]: Math.max(0, Math.min(product.stock, quantity)) }));
  }

  function checkout() {
    setError(null);
    startTransition(async () => {
      const result = await recordSale(
        cartEntries.map(([productId, quantity]) => ({ productId, quantity })),
      );
      if (result.error) {
        setError(result.error);
        return;
      }
      setSuccess({ saleId: result.saleId!, total });
      setCart({});
    });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div>
        <div className="relative">
          <Search size={16} className="absolute top-1/2 left-3.5 -translate-y-1/2 text-subtle" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un produit ou une référence…"
            className="w-full rounded-xl border border-border bg-surface py-3 pr-4 pl-10 text-sm placeholder:text-subtle focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
              activeCategory === "all"
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-border text-muted hover:text-foreground",
            )}
          >
            Tous
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={cn(
                "rounded-full border px-4 py-1.5 font-mono text-xs transition-colors",
                activeCategory === c.id
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-border text-muted hover:text-foreground",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.length === 0 && (
            <p className="col-span-full py-12 text-center text-sm text-subtle">
              Aucun produit ne correspond.
            </p>
          )}
          {filtered.map((product) => {
            const inCart = cart[product.id] ?? 0;
            const outOfStock = product.stock <= 0;
            return (
              <button
                key={product.id}
                onClick={() => !outOfStock && setQuantity(product.id, inCart + 1)}
                disabled={outOfStock || inCart >= product.stock}
                className={cn(
                  "rounded-xl border p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40",
                  inCart > 0 ? "border-accent/40 bg-accent/5" : "border-border bg-surface hover:border-border-hover",
                )}
              >
                <p className="font-medium">{product.name}</p>
                <p className="mt-1 font-mono text-xs text-subtle">
                  {formatDA(product.sellPrice)} · {product.stock} {product.unit} dispo.
                </p>
                {inCart > 0 && (
                  <span className="mt-2 inline-block rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-background">
                    {inCart} au panier
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-display font-semibold">Panier ({itemCount})</h2>

        {success && (
          <div className="flex items-start gap-2 rounded-lg border border-status-ok/30 bg-status-ok/10 p-3 text-sm text-status-ok">
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" />
            <div>
              Vente enregistrée — {formatDA(success.total)}
              <button
                onClick={() => setSuccess(null)}
                className="mt-1 block text-xs text-status-ok/80 underline"
              >
                Nouvelle vente
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="rounded-lg border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        {cartEntries.length === 0 ? (
          <p className="py-8 text-center text-sm text-subtle">Panier vide</p>
        ) : (
          <div className="max-h-[50vh] space-y-3 overflow-y-auto">
            {cartEntries.map(([id, qty]) => {
              const product = byId.get(id);
              if (!product) return null;
              return (
                <div key={id} className="flex items-center justify-between gap-2 text-sm">
                  <div className="min-w-0">
                    <p className="truncate font-medium">{product.name}</p>
                    <p className="text-xs text-subtle">{formatDA(product.sellPrice)} × {qty}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      onClick={() => setQuantity(id, qty - 1)}
                      aria-label="Retirer"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-accent hover:bg-surface-hover"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-4 text-center font-semibold">{qty}</span>
                    <button
                      onClick={() => setQuantity(id, qty + 1)}
                      disabled={qty >= product.stock}
                      aria-label="Ajouter"
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-accent hover:bg-surface-hover disabled:opacity-30"
                    >
                      <Plus size={13} />
                    </button>
                    <button
                      onClick={() => setQuantity(id, 0)}
                      aria-label="Supprimer"
                      className="text-subtle hover:text-red-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-border pt-4">
          <span className="text-muted">Total</span>
          <span className="font-display text-xl font-semibold">{formatDA(total)}</span>
        </div>

        <button
          onClick={checkout}
          disabled={isPending || cartEntries.length === 0}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-background transition-transform disabled:opacity-40 hover:scale-[1.01] active:scale-[0.99]"
        >
          {isPending && <Loader2 className="animate-spin" size={16} />}
          Encaisser
        </button>
      </div>
    </div>
  );
}
