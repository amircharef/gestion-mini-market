import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { db } from "@/lib/db";
import { getTodayStats, getTopProducts } from "@/lib/sales";
import { getLowStockProducts } from "@/lib/products";
import { formatDA } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminOverviewPage() {
  const [productCount, todayStats, topProducts, lowStock] = await Promise.all([
    db.product.count(),
    getTodayStats(),
    getTopProducts(5),
    getLowStockProducts(),
  ]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Vue d&apos;ensemble</h1>
      <p className="mt-1 text-sm text-muted">Bienvenue dans l&apos;espace gérant.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="font-mono text-xs text-subtle uppercase">Chiffre du jour</p>
          <p className="font-display mt-2 text-3xl font-semibold">{formatDA(todayStats.revenue)}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="font-mono text-xs text-subtle uppercase">Ventes aujourd&apos;hui</p>
          <p className="font-display mt-2 text-3xl font-semibold">{todayStats.saleCount}</p>
        </div>
        <div className="rounded-2xl border border-border bg-surface p-6">
          <p className="font-mono text-xs text-subtle uppercase">Produits au catalogue</p>
          <p className="font-display mt-2 text-3xl font-semibold">{productCount}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-sm font-semibold">Meilleures ventes du jour</h2>
          {topProducts.length === 0 ? (
            <p className="mt-4 text-sm text-subtle">Aucune vente encore aujourd&apos;hui.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {topProducts.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted">{product.name}</span>
                  <span className="font-mono text-foreground">{quantity} vendus</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display flex items-center gap-2 text-sm font-semibold">
            <AlertTriangle size={14} className="text-status-low" />
            Stock faible ou rupture
          </h2>
          {lowStock.length === 0 ? (
            <p className="mt-4 text-sm text-subtle">Tout le stock est au vert.</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {lowStock.map((product) => (
                <li key={product.id} className="flex items-center justify-between text-sm">
                  <span className="text-muted">{product.name}</span>
                  <span
                    className={`font-mono ${product.stock <= 0 ? "text-status-out" : "text-status-low"}`}
                  >
                    {product.stock} {product.unit}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/admin/pos"
          className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
        >
          Ouvrir la caisse
          <ArrowRight size={14} />
        </Link>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm text-accent hover:underline"
        >
          Gérer le catalogue
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
