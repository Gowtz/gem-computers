import { StorefrontClient } from "@/components/storefront/StorefrontClient";
import { getPublishedCategories, getPublishedProducts } from "@/lib/products";

export default async function HomePage() {
  const [products, categories] = await Promise.all([
    getPublishedProducts(),
    getPublishedCategories(),
  ]);

  return (
    <StorefrontClient
      initialProducts={products}
      initialCategories={categories}
    />
  );
}
