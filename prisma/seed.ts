import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { demoCategories } from "../src/data/demo/catalog";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const db = new PrismaClient({ adapter });

async function main() {
  const productIdByKey = new Map<string, string>();

  for (const category of demoCategories) {
    const catRecord = await db.category.upsert({
      where: { id: category.id },
      update: { name: category.name },
      create: { id: category.id, name: category.name },
    });

    for (const product of category.products) {
      const record = await db.product.upsert({
        where: { id: product.id },
        update: {
          name: product.name,
          sku: product.sku,
          costPrice: product.costPrice,
          sellPrice: product.sellPrice,
          stock: product.stock,
          unit: product.unit,
          lowStockThreshold: product.lowStockThreshold,
          categoryId: catRecord.id,
        },
        create: {
          id: product.id,
          name: product.name,
          sku: product.sku,
          costPrice: product.costPrice,
          sellPrice: product.sellPrice,
          stock: product.stock,
          unit: product.unit,
          lowStockThreshold: product.lowStockThreshold,
          categoryId: catRecord.id,
        },
      });
      productIdByKey.set(product.id, record.id);
    }
  }

  const demoSales = [
    {
      id: "sale-demo-1",
      hoursAgo: 6,
      items: [
        { productId: "prod-eau", quantity: 4 },
        { productId: "prod-chips", quantity: 2 },
      ],
    },
    {
      id: "sale-demo-2",
      hoursAgo: 4,
      items: [
        { productId: "prod-huile", quantity: 1 },
        { productId: "prod-sucre", quantity: 2 },
        { productId: "prod-farine", quantity: 1 },
      ],
    },
    {
      id: "sale-demo-3",
      hoursAgo: 2,
      items: [
        { productId: "prod-savon", quantity: 3 },
        { productId: "prod-dentifrice", quantity: 1 },
      ],
    },
    {
      id: "sale-demo-4",
      hoursAgo: 1,
      items: [
        { productId: "prod-soda", quantity: 6 },
        { productId: "prod-biscuits", quantity: 2 },
        { productId: "prod-eau", quantity: 2 },
      ],
    },
  ];

  for (const sale of demoSales) {
    const createdAt = new Date();
    createdAt.setHours(createdAt.getHours() - sale.hoursAgo);

    await db.saleItem.deleteMany({ where: { saleId: sale.id } });
    await db.sale.upsert({
      where: { id: sale.id },
      update: { createdAt },
      create: { id: sale.id, createdAt },
    });

    for (const line of sale.items) {
      const product = await db.product.findUniqueOrThrow({
        where: { id: productIdByKey.get(line.productId) },
      });
      await db.saleItem.create({
        data: {
          saleId: sale.id,
          productId: product.id,
          quantity: line.quantity,
          unitPrice: product.sellPrice,
        },
      });
    }
  }

  console.log(
    `Seed terminé : ${demoCategories.length} catégories, ${productIdByKey.size} produits, ${demoSales.length} ventes de démo.`,
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await db.$disconnect();
  });
