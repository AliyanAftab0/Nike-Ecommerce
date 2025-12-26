import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { eq, ne, and } from "drizzle-orm";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ProductCard } from "@/components/product/ProductCard";
import { formatPrice } from "@/lib/utils";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { ProductActions } from "@/components/product/ProductActions";
import { ProductGallery } from "@/components/product/ProductGallery";

interface ProductPageProps {
  params: Promise<{ productId: string }>;
}

export async function generateStaticParams() {
  const allProducts = await db.select({ id: products.id }).from(products);
  return allProducts.map((product) => ({
    productId: product.id,
  }));
}

export const revalidate = 60; // Revalidate every 60 seconds (ISR)
export const dynamicParams = true; // Allow new products to be generated on demand

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;

  const product = await db.query.products.findFirst({
    where: eq(products.id, productId),
  });

  if (!product) {
    notFound();
  }

  const relatedProducts = await db
    .select()
    .from(products)
    .where(
      and(eq(products.category, product.category), ne(products.id, product.id))
    )
    .limit(4);

  return (
    <div className="py-10">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Image Gallery */}
          <ProductGallery
            images={product.images as string[]}
            name={product.name}
          />

          {/* Product Info */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
                {product.name}
              </h1>
              <p className="font-bold text-lg mb-4">{product.category}</p>
              <p className="font-bold text-xl">{formatPrice(product.price)}</p>
            </div>

            {/* Product Actions (Size Selector, Add to Bag, Favorite) */}
            <ProductActions product={product as any} />

            <div className="pt-6 border-t border-gray-100 space-y-6">
              <p className="text-base leading-7 text-gray-700">
                {product.description}
              </p>

              <ul className="space-y-4 pt-4">
                <li className="flex items-start space-x-3 text-sm">
                  <Truck className="w-5 h-5 flex-shrink-0" />
                  <span>Free delivery on orders over $150.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <RotateCcw className="w-5 h-5 flex-shrink-0" />
                  <span>Free 30-day returns for members.</span>
                </li>
                <li className="flex items-start space-x-3 text-sm">
                  <ShieldCheck className="w-5 h-5 flex-shrink-0" />
                  <span>Secure payment with Stripe.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="py-20 border-t border-gray-100">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-10">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={p.price}
                  category={p.category}
                  image={p.images[0] as string}
                  status={p.status || "active"}
                />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
