"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { productFormSchema } from "@/lib/validations";

export interface ActionState {
  error?: string;
}

function parseForm(formData: FormData) {
  return productFormSchema.safeParse({
    name: formData.get("name"),
    sku: formData.get("sku"),
    costPrice: formData.get("costPrice"),
    sellPrice: formData.get("sellPrice"),
    stock: formData.get("stock") || 0,
    unit: formData.get("unit") || undefined,
    lowStockThreshold: formData.get("lowStockThreshold") || 5,
    categoryId: formData.get("categoryId"),
  });
}

function revalidateAdmin() {
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/pos");
}

function isUniqueConstraintError(err: unknown) {
  return (
    typeof err === "object" &&
    err !== null &&
    "code" in err &&
    (err as { code?: string }).code === "P2002"
  );
}

export async function createProduct(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Erreur de validation." };
  }
  try {
    await db.product.create({ data: parsed.data });
  } catch (err) {
    if (isUniqueConstraintError(err)) return { error: "Cette référence (SKU) existe déjà." };
    return { error: "Une erreur est survenue lors de la création." };
  }
  revalidateAdmin();
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Erreur de validation." };
  }
  try {
    await db.product.update({ where: { id }, data: parsed.data });
  } catch (err) {
    if (isUniqueConstraintError(err)) return { error: "Cette référence (SKU) existe déjà." };
    return { error: "Une erreur est survenue lors de la mise à jour." };
  }
  revalidateAdmin();
  redirect("/admin/products");
}

export async function deleteProduct(id: string) {
  await db.product.delete({ where: { id } });
  revalidateAdmin();
}

export async function restockProduct(id: string, quantity: number) {
  if (quantity <= 0) return;
  await db.product.update({ where: { id }, data: { stock: { increment: quantity } } });
  revalidateAdmin();
}
