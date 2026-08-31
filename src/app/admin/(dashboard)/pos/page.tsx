import type { Metadata } from "next";
import { getAllProducts, getAllCategories } from "@/lib/products";
import { PosScreen } from "@/components/admin/PosScreen";

export const metadata: Metadata = {
  title: "Caisse",
  robots: { index: false, follow: false },
};

export default async function PosPage() {
  const [products, categories] = await Promise.all([getAllProducts(), getAllCategories()]);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold">Caisse</h1>
      <p className="mt-1 text-sm text-muted">Sélectionne les articles, puis encaisse.</p>

      <div className="mt-8">
        <PosScreen
          products={products.map((p) => ({
            id: p.id,
            name: p.name,
            sku: p.sku,
            sellPrice: p.sellPrice,
            stock: p.stock,
            unit: p.unit,
            category: { id: p.category.id, name: p.category.name },
          }))}
          categories={categories}
        />
      </div>
    </div>
  );
}
