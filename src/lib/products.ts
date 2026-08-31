import { db } from "@/lib/db";

export async function getAllCategories() {
  return db.category.findMany({ orderBy: { order: "asc" } });
}

export async function getCategoryById(id: string) {
  return db.category.findUnique({ where: { id } });
}

export async function getAllProducts() {
  return db.product.findMany({
    orderBy: { name: "asc" },
    include: { category: true },
  });
}

export async function getProductById(id: string) {
  return db.product.findUnique({ where: { id } });
}

export async function getLowStockProducts() {
  const products = await db.product.findMany({ include: { category: true } });
  return products.filter((p) => p.stock <= p.lowStockThreshold);
}
