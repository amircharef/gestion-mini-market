"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { categoryFormSchema } from "@/lib/validations";

export interface ActionState {
  error?: string;
}

function parseForm(formData: FormData) {
  return categoryFormSchema.safeParse({
    name: formData.get("name"),
    order: formData.get("order") || 0,
  });
}

function revalidateAdmin() {
  revalidatePath("/admin");
  revalidatePath("/admin/products");
  revalidatePath("/admin/pos");
}

export async function createCategory(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Erreur de validation." };
  }
  await db.category.create({ data: parsed.data });
  revalidateAdmin();
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function updateCategory(
  id: string,
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = parseForm(formData);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Erreur de validation." };
  }
  await db.category.update({ where: { id }, data: parsed.data });
  revalidateAdmin();
  revalidatePath("/admin/categories");
  redirect("/admin/categories");
}

export async function deleteCategory(id: string) {
  await db.category.delete({ where: { id } });
  revalidateAdmin();
  revalidatePath("/admin/categories");
}
