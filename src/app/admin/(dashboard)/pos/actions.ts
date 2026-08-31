"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { placeSaleSchema } from "@/lib/validations";

export interface SaleActionState {
  error?: string;
  saleId?: string;
}

export async function recordSale(items: { productId: string; quantity: number }[]): Promise<SaleActionState> {
  const parsed = placeSaleSchema.safeParse({ items });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Panier invalide." };
  }

  const products = await db.product.findMany({
    where: { id: { in: parsed.data.items.map((i) => i.productId) } },
  });
  const byId = new Map(products.map((p) => [p.id, p]));

  for (const item of parsed.data.items) {
    const product = byId.get(item.productId);
    if (!product) return { error: "Un article n'existe plus." };
    if (product.stock < item.quantity) {
      return { error: `Stock insuffisant pour "${product.name}" (${product.stock} restant).` };
    }
  }

  const sale = await db.$transaction(async (tx) => {
    const created = await tx.sale.create({
      data: {
        items: {
          create: parsed.data.items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            unitPrice: byId.get(i.productId)!.sellPrice,
          })),
        },
      },
    });

    for (const item of parsed.data.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return created;
  });

  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/sales");
  revalidatePath("/admin/pos");

  return { saleId: sale.id };
}
