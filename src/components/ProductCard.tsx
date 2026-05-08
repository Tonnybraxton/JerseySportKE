import Link from "next/link";
import { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) =>
    `KES ${price.toLocaleString("en-KE")}`;

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-white rounded-lg overflow-hidden"
    >
      {/* Image container */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-black text-white text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-sm">
            {product.badge}
          </span>
        )}
        <div className="w-full h-full flex items-center justify-center p-8 group-hover:scale-105 transition-transform duration-500">
          <div className="w-full h-full bg-gradient-to-br from-green-800/20 via-gray-900/30 to-red-800/20 rounded-lg flex items-center justify-center">
            <div className="text-center px-4">
              <p className="text-gray-600 font-bold text-sm">{product.team}</p>
              <p className="text-gray-500 text-xs mt-1">{product.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Product info */}
      <div className="p-4">
        <p className="text-[11px] text-gray-400 tracking-wider uppercase">
          {product.team}
        </p>
        <h3 className="text-sm font-bold mt-1 group-hover:text-green-700 transition-colors line-clamp-2">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-semibold">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Size badges */}
        <div className="flex flex-wrap gap-1 mt-3">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="text-[10px] border border-gray-200 rounded px-1.5 py-0.5 text-gray-500"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
