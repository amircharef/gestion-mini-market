import Link from "next/link";
import type { Metadata } from "next";
import { Plus, AlertTriangle } from "lucide-react";
import { getAllProducts } from "@/lib/products";
import { deleteProduct, restockProduct } from "./actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { RestockButton } from "@/components/admin/RestockButton";
import { formatDA, cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Produits",
  robots: { index: false, follow: false },
};

function stockBadge(stock: number, threshold: number) {
  if (stock <= 0) return { label: "Rupture", className: "bg-status-out/10 text-status-out" };
  if (stock <= threshold) return { label: "Stock faible", className: "bg-status-low/10 text-status-low" };
  return { label: "En stock", className: "bg-status-ok/10 text-status-ok" };
}

export default async function AdminProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold">Produits</h1>
          <p className="mt-1 text-sm text-muted">
            {products.length} produit{products.length > 1 ? "s" : ""} au catalogue
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-background"
        >
          <Plus size={14} />
          Nouveau produit
        </Link>
      </div>

      <div className="mt-8 space-y-3">
        {products.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-subtle">
            Aucun produit pour l&apos;instant.
          </p>
        )}

        {products.map((product) => {
          const badge = stockBadge(product.stock, product.lowStockThreshold);
          return (
            <div
              key={product.id}
              className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-surface p-5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="truncate font-display font-semibold">{product.name}</h3>
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", badge.className)}>
                    {badge.label}
                  </span>
                  {product.stock <= product.lowStockThreshold && (
                    <AlertTriangle size={12} className="text-status-low" />
                  )}
                </div>
                <p className="mt-1 truncate text-xs text-subtle">
                  {product.category.name} · SKU {product.sku} · {formatDA(product.sellPrice)} ·
                  Stock : {product.stock} {product.unit}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <RestockButton productId={product.id} action={restockProduct} />
                <Link
                  href={`/admin/products/${product.id}/edit`}
                  className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted hover:text-foreground"
                >
                  Modifier
                </Link>
                <DeleteButton
                  action={deleteProduct.bind(null, product.id)}
                  confirmMessage={`Supprimer le produit "${product.name}" ?`}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
