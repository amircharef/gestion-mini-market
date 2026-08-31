// Seed data for prisma/seed.ts — prix en DA.
export const demoCategories = [
  {
    id: "cat-epicerie",
    name: "Épicerie",
    products: [
      { id: "prod-huile", name: "Huile de table 1L", sku: "EPI-001", costPrice: 350, sellPrice: 420, stock: 40, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-sucre", name: "Sucre 1kg", sku: "EPI-002", costPrice: 130, sellPrice: 160, stock: 60, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-farine", name: "Farine 1kg", sku: "EPI-003", costPrice: 90, sellPrice: 120, stock: 50, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-pates", name: "Pâtes 500g", sku: "EPI-004", costPrice: 80, sellPrice: 110, stock: 70, unit: "unité", lowStockThreshold: 15 },
    ],
  },
  {
    id: "cat-boissons",
    name: "Boissons",
    products: [
      { id: "prod-eau", name: "Eau minérale 1.5L", sku: "BOI-001", costPrice: 40, sellPrice: 60, stock: 100, unit: "unité", lowStockThreshold: 20 },
      { id: "prod-jus", name: "Jus d'orange 1L", sku: "BOI-002", costPrice: 150, sellPrice: 200, stock: 30, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-soda", name: "Soda 33cl", sku: "BOI-003", costPrice: 60, sellPrice: 90, stock: 80, unit: "unité", lowStockThreshold: 15 },
      { id: "prod-cafe", name: "Café moulu 250g", sku: "BOI-004", costPrice: 380, sellPrice: 480, stock: 20, unit: "unité", lowStockThreshold: 8 },
    ],
  },
  {
    id: "cat-hygiene",
    name: "Hygiène",
    products: [
      { id: "prod-savon", name: "Savon de toilette", sku: "HYG-001", costPrice: 80, sellPrice: 120, stock: 45, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-shampoing", name: "Shampoing 400ml", sku: "HYG-002", costPrice: 350, sellPrice: 450, stock: 8, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-dentifrice", name: "Dentifrice", sku: "HYG-003", costPrice: 180, sellPrice: 250, stock: 25, unit: "unité", lowStockThreshold: 8 },
    ],
  },
  {
    id: "cat-snacks",
    name: "Snacks",
    products: [
      { id: "prod-chips", name: "Chips 100g", sku: "SNK-001", costPrice: 90, sellPrice: 130, stock: 55, unit: "unité", lowStockThreshold: 15 },
      { id: "prod-biscuits", name: "Biscuits", sku: "SNK-002", costPrice: 100, sellPrice: 150, stock: 40, unit: "unité", lowStockThreshold: 10 },
      { id: "prod-chocolat", name: "Chocolat", sku: "SNK-003", costPrice: 150, sellPrice: 220, stock: 0, unit: "unité", lowStockThreshold: 8 },
    ],
  },
];
