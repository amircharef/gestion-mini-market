import { z } from "zod";

export const categoryFormSchema = z.object({
  name: z.string().min(2, "Nom trop court."),
  order: z.coerce.number().int().optional().default(0),
});

export type CategoryFormInput = z.infer<typeof categoryFormSchema>;

export const productFormSchema = z.object({
  name: z.string().min(2, "Nom trop court."),
  sku: z.string().min(1, "Référence requise."),
  costPrice: z.coerce.number().int().min(0, "Prix d'achat invalide."),
  sellPrice: z.coerce.number().int().min(0, "Prix de vente invalide."),
  stock: z.coerce.number().int().min(0).optional().default(0),
  unit: z.string().trim().min(1).optional().default("unité"),
  lowStockThreshold: z.coerce.number().int().min(0).optional().default(5),
  categoryId: z.string().min(1, "Catégorie requise."),
});

export type ProductFormInput = z.infer<typeof productFormSchema>;

export const saleItemSchema = z.object({
  productId: z.string(),
  quantity: z.number().int().min(1).max(999),
});

export const placeSaleSchema = z.object({
  items: z.array(saleItemSchema).min(1, "Le panier est vide."),
});

export type PlaceSaleInput = z.infer<typeof placeSaleSchema>;
