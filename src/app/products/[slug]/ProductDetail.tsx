"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/types";
import ProductCard from "@/components/ProductCard";

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetail({
  product,
  relatedProducts,
}: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const formatPrice = (price: number) =>
    `KES ${price.toLocaleString("en-KE")}`;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav className="text-xs text-gray-400 mb-8">
          <Link href="/" className="hover:text-gray-600">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/products" className="hover:text-gray-600">
            Products
          </Link>{" "}
          / <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Product image */}
          <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden">
            {product.badge && (
              <span className="relative top-4 left-4 z-10 bg-black text-white text-[10px] font-bold tracking-wider px-3 py-1 rounded-sm inline-block">
                {product.badge}
              </span>
            )}
            <div className="w-full h-full flex items-center justify-center p-12">
              <div className="w-full h-full bg-gradient-to-br from-green-800/20 via-gray-900/30 to-red-800/20 rounded-lg flex items-center justify-center">
                <div className="text-center px-6">
                  <p className="text-gray-600 font-bold text-xl">
                    {product.team}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">{product.name}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product details */}
          <div>
            <p className="text-xs text-gray-400 tracking-widest uppercase">
              {product.team}
            </p>
            <h1 className="text-2xl sm:text-3xl font-black mt-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mt-4">
              <span className="text-xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-gray-400 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="text-sm text-gray-600 mt-6 leading-relaxed">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold">Size</p>
                <button className="text-xs text-gray-400 underline hover:text-gray-600">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const inStock = (product.stock[size] ?? 0) > 0;
                  return (
                    <button
                      key={size}
                      onClick={() => inStock && setSelectedSize(size)}
                      disabled={!inStock}
                      className={`px-4 py-2.5 border text-sm font-medium transition-all ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : inStock
                          ? "border-gray-300 hover:border-gray-900"
                          : "border-gray-100 text-gray-300 cursor-not-allowed line-through"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {selectedSize && (
                <p className="text-xs text-gray-400 mt-2">
                  {product.stock[selectedSize]} left in stock
                </p>
              )}
            </div>

            {/* Add to cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full mt-8 py-4 text-sm font-bold tracking-wider transition-all ${
                addedToCart
                  ? "bg-green-700 text-white"
                  : selectedSize
                  ? "bg-black text-white hover:bg-gray-800"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              {addedToCart
                ? "ADDED TO CART"
                : selectedSize
                ? product.isPreOrder
                  ? "PRE-ORDER"
                  : "ADD TO CART"
                : "SELECT A SIZE"}
            </button>

            {/* Features */}
            <div className="mt-8 space-y-3">
              {[
                "Free shipping on orders over KES 5,000",
                "Premium breathable performance fabric",
                "Machine washable — easy care",
                "Nationwide delivery across Kenya",
              ].map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-green-700 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-xs text-gray-600">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black tracking-tight mb-8">
              YOU MAY ALSO LIKE
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
