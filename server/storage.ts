import { products, type Product, type InsertProduct } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  seedProducts(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async seedProducts(): Promise<void> {
    const existing = await this.getProducts();
    if (existing.length > 0) return;

    const seedData: InsertProduct[] = [
      {
        name: "Premium Super Singer Set",
        description: "High-quality multi-colored check lungies, premium cotton blend.",
        price: 450,
        imageUrl: "/images/lungie-premium-set.jpg",
        category: "Premium",
        isNew: true,
      },
      {
        name: "403 Blue Check Special",
        description: "Classic blue check patterns, comfortable daily wear.",
        price: 380,
        imageUrl: "/images/lungie-403-blue.jpg",
        category: "Classic",
        isNew: false,
      },
      {
        name: "909 Superior Quality",
        description: "Superior quality 909 brand lungies with rich colors.",
        price: 500,
        imageUrl: "/images/lungie-909-circle.jpg",
        category: "Premium",
        isNew: true,
      },
      {
        name: "Red Ant Collection",
        description: "Durable and stylish Red Ant brand lungies.",
        price: 350,
        imageUrl: "/images/red-ant-fan.jpg",
        category: "Daily Wear",
        isNew: false,
      },
      {
        name: "Red Ant Check Stack",
        description: "A variety of check patterns from the Red Ant collection.",
        price: 350,
        imageUrl: "/images/red-ant-stack.jpg",
        category: "Daily Wear",
        isNew: false,
      },
      {
        name: "402 Ring Series",
        description: "Elegant 402 series with unique ring patterns.",
        price: 400,
        imageUrl: "/images/ring-402-grey.jpg",
        category: "Cotton",
        isNew: false,
      },
      {
        name: "DOM DOM 402",
        description: "Traditional DOM DOM brand 402 cotton lungies.",
        price: 410,
        imageUrl: "/images/dom-dom-402.jpg",
        category: "Cotton",
        isNew: true,
      },
      {
        name: "402 Mixed Set",
        description: "Assorted mix of 402 series cotton lungies.",
        price: 400,
        imageUrl: "/images/set-mix-402.jpg",
        category: "Cotton",
        isNew: false,
      },
    ];

    for (const p of seedData) {
      await this.createProduct(p);
    }
  }
}

export const storage = new DatabaseStorage();
