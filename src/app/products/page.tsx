import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";
import Link from "next/link";

interface ProductsPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const { category } = await searchParams;

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  const categoryTitle = category
    ? category
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "All Products";

  return (
    <>
      {/* Page header */}
      <div className="bg-black text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            {categoryTitle.toUpperCase()}
          </h1>
          <p className="text-gray-400 text-sm mt-3">
            {filteredProducts.length} products
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href="/products"
            className={`text-xs px-4 py-2 rounded-full border transition-colors ${
              !category
                ? "bg-black text-white border-black"
                : "border-gray-300 hover:border-gray-900"
            }`}
          >
            All
          </Link>
          {[
            { label: "National Team", value: "national-team" },
            { label: "KPL Teams", value: "kpl-teams" },
            { label: "Legends", value: "legends" },
            { label: "T-Shirts", value: "t-shirts" },
            { label: "Bestsellers", value: "bestsellers" },
            { label: "International", value: "international" },
          ].map((cat) => (
            <Link
              key={cat.value}
              href={`/products?category=${cat.value}`}
              className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                category === cat.value
                  ? "bg-black text-white border-black"
                  : "border-gray-300 hover:border-gray-900"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>

        {/* Products grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products found</p>
            <Link
              href="/products"
              className="inline-block mt-4 text-sm font-semibold text-green-700 hover:underline"
            >
              View all products
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
