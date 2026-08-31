import type { Metadata } from "next";
import { getRecentSales, saleTotal } from "@/lib/sales";
import { formatDA } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Ventes",
  robots: { index: false, follow: false },
};

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export default async function SalesPage() {
  const sales = await getRecentSales(100);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Ventes</h1>
      <p className="mt-1 text-sm text-muted">
        {sales.length} vente{sales.length > 1 ? "s" : ""} récente{sales.length > 1 ? "s" : ""}
      </p>

      <div className="mt-8 space-y-3">
        {sales.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-subtle">
            Aucune vente pour l&apos;instant.
          </p>
        )}

        {sales.map((sale) => (
          <div key={sale.id} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-subtle">
                Vente #{sale.id.slice(-6)} · {formatDateTime(sale.createdAt)}
              </span>
              <span className="font-display font-semibold">{formatDA(saleTotal(sale.items))}</span>
            </div>
            <ul className="mt-2 space-y-0.5 text-sm text-muted">
              {sale.items.map((item) => (
                <li key={item.id}>
                  {item.quantity} × {item.product.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
