import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { eq, and, gte, lte, sql, or } from "drizzle-orm";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductGridProps {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  query?: string;
}

export async function ProductGrid({
  category,
  minPrice,
  maxPrice,
  sort,
  query,
}: ProductGridProps) {
  // Build filters
  const conditions = [eq(products.status, "active")];
  if (category && category !== "all") {
    conditions.push(eq(products.category, category));
  }
  if (minPrice !== undefined) {
    conditions.push(gte(sql`CAST(${products.price} AS DECIMAL)`, minPrice));
  }
  if (maxPrice !== undefined) {
    conditions.push(lte(sql`CAST(${products.price} AS DECIMAL)`, maxPrice));
  }
  if (query) {
    conditions.push(
      or(
        sql`${products.name} ILIKE ${`%${query}%`}`,
        sql`${products.description} ILIKE ${`%${query}%`}`
      ) as any
    );
  }

  // Fetch products with filters
  const shopProducts = await db
    .select()
    .from(products)
    .where(and(...conditions));

  // Sort products
  const sortedProducts = [...shopProducts].sort((a, b) => {
    if (sort === "price-low") return Number(a.price) - Number(b.price);
    if (sort === "price-high") return Number(b.price) - Number(a.price);
    // newest
    return new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime();
  });

  if (sortedProducts.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500 font-medium">
          No products found matching your criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedProducts.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          price={product.price}
          category={product.category}
          image={product.images[0] as string}
          status={product.status || "active"}
        />
      ))}
    </div>
  );
}
