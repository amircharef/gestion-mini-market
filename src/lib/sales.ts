import { db } from "@/lib/db";

export async function getRecentSales(limit = 50) {
  return db.sale.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
    include: { items: { include: { product: true } } },
  });
}

export function saleTotal(items: { quantity: number; unitPrice: number }[]) {
  return items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
}

export async function getTodayStats() {
  const since = new Date();
  since.setHours(0, 0, 0, 0);

  const sales = await db.sale.findMany({
    where: { createdAt: { gte: since } },
    include: { items: true },
  });

  const revenue = sales.reduce(
    (sum, s) => sum + s.items.reduce((s2, i) => s2 + i.quantity * i.unitPrice, 0),
    0,
  );

  const itemCounts = new Map<string, number>();
  for (const sale of sales) {
    for (const item of sale.items) {
      itemCounts.set(item.productId, (itemCounts.get(item.productId) ?? 0) + item.quantity);
    }
  }

  return { saleCount: sales.length, revenue, itemCounts };
}

export async function getTopProducts(limit = 5) {
  const { itemCounts } = await getTodayStats();
  const sorted = [...itemCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit);
  const products = await db.product.findMany({
    where: { id: { in: sorted.map(([id]) => id) } },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  const result: { product: (typeof products)[number]; quantity: number }[] = [];
  for (const [id, quantity] of sorted) {
    const product = byId.get(id);
    if (product) result.push({ product, quantity });
  }
  return result;
}
