import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import type {
  CategorySlug,
  ContactMessage,
  JournalPost,
  NewsletterSubscriber,
  Order,
  OrderItem,
  Product,
} from "@/types/store";
import { SEED_JOURNAL_POSTS, SEED_PRODUCTS } from "./seed-data";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "paila.db");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec("PRAGMA journal_mode = WAL;");

  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      category TEXT NOT NULL,
      category_label TEXT NOT NULL,
      price_npr INTEGER NOT NULL,
      compare_at_price_npr INTEGER,
      short_description TEXT NOT NULL,
      description TEXT NOT NULL,
      images_json TEXT NOT NULL,
      colors_json TEXT NOT NULL,
      sizes_json TEXT NOT NULL,
      specs_json TEXT NOT NULL,
      highlights_json TEXT NOT NULL,
      stock_count INTEGER NOT NULL DEFAULT 0,
      is_featured INTEGER NOT NULL DEFAULT 0,
      is_best_seller INTEGER NOT NULL DEFAULT 0,
      is_concept INTEGER NOT NULL DEFAULT 1,
      is_verified_catalog INTEGER NOT NULL DEFAULT 0,
      popularity_score INTEGER NOT NULL DEFAULT 50,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT UNIQUE NOT NULL,
      customer_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      province TEXT NOT NULL,
      notes TEXT NOT NULL DEFAULT '',
      payment_method TEXT NOT NULL,
      status TEXT NOT NULL,
      items_json TEXT NOT NULL,
      subtotal_npr INTEGER NOT NULL,
      shipping_npr INTEGER NOT NULL,
      total_npr INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS journal_posts (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      category TEXT NOT NULL,
      reading_time TEXT NOT NULL,
      published_at TEXT NOT NULL,
      author TEXT NOT NULL,
      cover_image TEXT NOT NULL,
      cover_alt TEXT NOT NULL,
      keywords_json TEXT NOT NULL,
      sections_json TEXT NOT NULL
    );
  `);

  seedIfEmpty(db);
  dbInstance = db;
  return db;
}

function seedIfEmpty(db: DatabaseSync) {
  const productCountRow = db
    .prepare("SELECT COUNT(*) as count FROM products")
    .get() as { count: number };

  if (productCountRow.count === 0) {
    const insertProduct = db.prepare(`
      INSERT INTO products (
        id, slug, name, subtitle, category, category_label,
        price_npr, compare_at_price_npr, short_description, description,
        images_json, colors_json, sizes_json, specs_json, highlights_json,
        stock_count, is_featured, is_best_seller, is_concept, is_verified_catalog,
        popularity_score, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const baseDate = new Date("2026-11-01T08:00:00Z").getTime();
    SEED_PRODUCTS.forEach((p, idx) => {
      insertProduct.run(
        `prod_${idx + 1}`,
        p.slug,
        p.name,
        p.subtitle,
        p.category,
        p.categoryLabel,
        p.priceNpr,
        p.compareAtPriceNpr,
        p.shortDescription,
        p.description,
        JSON.stringify(p.images),
        JSON.stringify(p.colors),
        JSON.stringify(p.sizes),
        JSON.stringify(p.specs),
        JSON.stringify(p.highlights),
        p.stockCount,
        p.isFeatured ? 1 : 0,
        p.isBestSeller ? 1 : 0,
        p.isConcept ? 1 : 0,
        p.isVerifiedCatalog ? 1 : 0,
        p.popularityScore,
        new Date(baseDate + idx * 86400000).toISOString()
      );
    });
  }

  const journalCountRow = db
    .prepare("SELECT COUNT(*) as count FROM journal_posts")
    .get() as { count: number };

  if (journalCountRow.count === 0) {
    const insertPost = db.prepare(`
      INSERT INTO journal_posts (
        id, slug, title, excerpt, category, reading_time, published_at,
        author, cover_image, cover_alt, keywords_json, sections_json
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    SEED_JOURNAL_POSTS.forEach((post, idx) => {
      insertPost.run(
        `post_${idx + 1}`,
        post.slug,
        post.title,
        post.excerpt,
        post.category,
        post.readingTime,
        post.publishedAt,
        post.author,
        post.coverImage,
        post.coverAlt,
        JSON.stringify(post.keywords),
        JSON.stringify(post.sections)
      );
    });
  }
}

function rowToProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    subtitle: String(row.subtitle),
    category: String(row.category) as CategorySlug,
    categoryLabel: String(row.category_label),
    priceNpr: Number(row.price_npr),
    compareAtPriceNpr:
      row.compare_at_price_npr === null ? null : Number(row.compare_at_price_npr),
    shortDescription: String(row.short_description),
    description: String(row.description),
    images: JSON.parse(String(row.images_json)),
    colors: JSON.parse(String(row.colors_json)),
    sizes: JSON.parse(String(row.sizes_json)),
    specs: JSON.parse(String(row.specs_json)),
    highlights: JSON.parse(String(row.highlights_json)),
    stockCount: Number(row.stock_count),
    isFeatured: Boolean(row.is_featured),
    isBestSeller: Boolean(row.is_best_seller),
    isConcept: Boolean(row.is_concept),
    isVerifiedCatalog: Boolean(row.is_verified_catalog),
    popularityScore: Number(row.popularity_score),
    createdAt: String(row.created_at),
  };
}

export interface ProductQueryFilters {
  category?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: number;
  color?: string;
  sort?: "popular" | "price-asc" | "price-desc" | "newest";
  featured?: boolean;
  bestSeller?: boolean;
}

export function getProducts(filters: ProductQueryFilters = {}): Product[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM products").all() as Record<string, unknown>[];
  let products = rows.map(rowToProduct);

  if (filters.category && filters.category !== "all") {
    products = products.filter((p) => p.category === filters.category);
  }
  if (filters.featured) {
    products = products.filter((p) => p.isFeatured);
  }
  if (filters.bestSeller) {
    products = products.filter((p) => p.isBestSeller);
  }
  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }
  if (typeof filters.minPrice === "number" && !Number.isNaN(filters.minPrice)) {
    products = products.filter((p) => p.priceNpr >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === "number" && !Number.isNaN(filters.maxPrice)) {
    products = products.filter((p) => p.priceNpr <= filters.maxPrice!);
  }
  if (typeof filters.size === "number" && !Number.isNaN(filters.size)) {
    products = products.filter((p) => p.sizes.includes(filters.size!));
  }
  if (filters.color && filters.color !== "all") {
    const cLower = filters.color.toLowerCase();
    products = products.filter((p) =>
      p.colors.some((c) => c.name.toLowerCase() === cLower)
    );
  }

  switch (filters.sort) {
    case "price-asc":
      products.sort((a, b) => a.priceNpr - b.priceNpr);
      break;
    case "price-desc":
      products.sort((a, b) => b.priceNpr - a.priceNpr);
      break;
    case "newest":
      products.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "popular":
    default:
      products.sort((a, b) => b.popularityScore - a.popularityScore);
      break;
  }

  return products;
}

export function getProductBySlug(slug: string): Product | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM products WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? rowToProduct(row) : null;
}

export function getProductById(id: string): Product | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM products WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? rowToProduct(row) : null;
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const all = getProducts().filter((p) => p.id !== product.id);
  const sameCategory = all.filter((p) => p.category === product.category);
  const others = all.filter((p) => p.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export function createProduct(
  input: Omit<Product, "id" | "createdAt">
): Product {
  const db = getDb();
  const id = `prod_${crypto.randomBytes(6).toString("hex")}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO products (
      id, slug, name, subtitle, category, category_label,
      price_npr, compare_at_price_npr, short_description, description,
      images_json, colors_json, sizes_json, specs_json, highlights_json,
      stock_count, is_featured, is_best_seller, is_concept, is_verified_catalog,
      popularity_score, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.slug,
    input.name,
    input.subtitle,
    input.category,
    input.categoryLabel,
    input.priceNpr,
    input.compareAtPriceNpr,
    input.shortDescription,
    input.description,
    JSON.stringify(input.images),
    JSON.stringify(input.colors),
    JSON.stringify(input.sizes),
    JSON.stringify(input.specs),
    JSON.stringify(input.highlights),
    input.stockCount,
    input.isFeatured ? 1 : 0,
    input.isBestSeller ? 1 : 0,
    input.isConcept ? 1 : 0,
    input.isVerifiedCatalog ? 1 : 0,
    input.popularityScore,
    createdAt
  );

  return getProductById(id)!;
}

export function updateProduct(
  id: string,
  patch: Partial<Omit<Product, "id" | "createdAt">>
): Product | null {
  const existing = getProductById(id);
  if (!existing) return null;

  const merged: Product = {
    ...existing,
    ...patch,
    specs: patch.specs ? { ...existing.specs, ...patch.specs } : existing.specs,
  };

  const db = getDb();
  db.prepare(`
    UPDATE products SET
      slug = ?, name = ?, subtitle = ?, category = ?, category_label = ?,
      price_npr = ?, compare_at_price_npr = ?, short_description = ?, description = ?,
      images_json = ?, colors_json = ?, sizes_json = ?, specs_json = ?, highlights_json = ?,
      stock_count = ?, is_featured = ?, is_best_seller = ?, is_concept = ?,
      is_verified_catalog = ?, popularity_score = ?
    WHERE id = ?
  `).run(
    merged.slug,
    merged.name,
    merged.subtitle,
    merged.category,
    merged.categoryLabel,
    merged.priceNpr,
    merged.compareAtPriceNpr,
    merged.shortDescription,
    merged.description,
    JSON.stringify(merged.images),
    JSON.stringify(merged.colors),
    JSON.stringify(merged.sizes),
    JSON.stringify(merged.specs),
    JSON.stringify(merged.highlights),
    merged.stockCount,
    merged.isFeatured ? 1 : 0,
    merged.isBestSeller ? 1 : 0,
    merged.isConcept ? 1 : 0,
    merged.isVerifiedCatalog ? 1 : 0,
    merged.popularityScore,
    id
  );

  return getProductById(id);
}

export function deleteProduct(id: string): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM products WHERE id = ?").run(id);
  return Number(res.changes) > 0;
}

export function createOrder(input: {
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  notes?: string;
  paymentMethod: Order["paymentMethod"];
  items: OrderItem[];
}): Order {
  const db = getDb();
  const id = `ord_${crypto.randomBytes(6).toString("hex")}`;
  const orderNumber = `PL-${new Date().getFullYear()}-${Math.floor(
    100000 + Math.random() * 900000
  )}`;
  const subtotalNpr = input.items.reduce(
    (sum, item) => sum + item.unitPriceNpr * item.quantity,
    0
  );
  const shippingNpr = subtotalNpr >= 15000 ? 0 : 250;
  const totalNpr = subtotalNpr + shippingNpr;
  const createdAt = new Date().toISOString();
  const status: Order["status"] = "pending_confirmation";

  db.prepare(`
    INSERT INTO orders (
      id, order_number, customer_name, email, phone, address, city, province,
      notes, payment_method, status, items_json, subtotal_npr, shipping_npr, total_npr, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    orderNumber,
    input.customerName,
    input.email,
    input.phone,
    input.address,
    input.city,
    input.province,
    input.notes ?? "",
    input.paymentMethod,
    status,
    JSON.stringify(input.items),
    subtotalNpr,
    shippingNpr,
    totalNpr,
    createdAt
  );

  return getOrderByNumber(orderNumber)!;
}

function rowToOrder(row: Record<string, unknown>): Order {
  return {
    id: String(row.id),
    orderNumber: String(row.order_number),
    customerName: String(row.customer_name),
    email: String(row.email),
    phone: String(row.phone),
    address: String(row.address),
    city: String(row.city),
    province: String(row.province),
    notes: String(row.notes),
    paymentMethod: String(row.payment_method) as Order["paymentMethod"],
    status: String(row.status) as Order["status"],
    items: JSON.parse(String(row.items_json)),
    subtotalNpr: Number(row.subtotal_npr),
    shippingNpr: Number(row.shipping_npr),
    totalNpr: Number(row.total_npr),
    createdAt: String(row.created_at),
  };
}

export function getOrderByNumber(orderNumber: string): Order | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM orders WHERE order_number = ?")
    .get(orderNumber) as Record<string, unknown> | undefined;
  return row ? rowToOrder(row) : null;
}

export function getOrders(): Order[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM orders ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(rowToOrder);
}

export function addNewsletterSubscriber(email: string): {
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
} {
  const db = getDb();
  const normalized = email.trim().toLowerCase();
  const existing = db
    .prepare("SELECT * FROM newsletter_subscribers WHERE email = ?")
    .get(normalized) as Record<string, unknown> | undefined;

  if (existing) {
    return {
      subscriber: {
        id: String(existing.id),
        email: String(existing.email),
        createdAt: String(existing.created_at),
      },
      alreadySubscribed: true,
    };
  }

  const id = `sub_${crypto.randomBytes(6).toString("hex")}`;
  const createdAt = new Date().toISOString();
  db.prepare(
    "INSERT INTO newsletter_subscribers (id, email, created_at) VALUES (?, ?, ?)"
  ).run(id, normalized, createdAt);

  return {
    subscriber: { id, email: normalized, createdAt },
    alreadySubscribed: false,
  };
}

export function getNewsletterSubscribers(): NewsletterSubscriber[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM newsletter_subscribers ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    email: String(r.email),
    createdAt: String(r.created_at),
  }));
}

export function addContactMessage(input: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}): ContactMessage {
  const db = getDb();
  const id = `msg_${crypto.randomBytes(6).toString("hex")}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO contact_messages (id, name, email, phone, subject, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.name.trim(),
    input.email.trim(),
    (input.phone ?? "").trim(),
    input.subject.trim(),
    input.message.trim(),
    createdAt
  );

  return {
    id,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: (input.phone ?? "").trim(),
    subject: input.subject.trim(),
    message: input.message.trim(),
    createdAt,
  };
}

export function getContactMessages(): ContactMessage[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM contact_messages ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: String(r.id),
    name: String(r.name),
    email: String(r.email),
    phone: String(r.phone),
    subject: String(r.subject),
    message: String(r.message),
    createdAt: String(r.created_at),
  }));
}

function rowToJournal(row: Record<string, unknown>): JournalPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt),
    category: String(row.category),
    readingTime: String(row.reading_time),
    publishedAt: String(row.published_at),
    author: String(row.author),
    coverImage: String(row.cover_image),
    coverAlt: String(row.cover_alt),
    keywords: JSON.parse(String(row.keywords_json)),
    sections: JSON.parse(String(row.sections_json)),
  };
}

export function getJournalPosts(): JournalPost[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM journal_posts ORDER BY published_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(rowToJournal);
}

export function getJournalPostBySlug(slug: string): JournalPost | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM journal_posts WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? rowToJournal(row) : null;
}
