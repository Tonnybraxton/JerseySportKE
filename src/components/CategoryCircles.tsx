import Link from "next/link";
import { Category } from "@/lib/types";

interface CategoryCirclesProps {
  categories: Category[];
}

const categoryColors: Record<string, string> = {
  "new-arrivals": "from-green-600 to-green-800",
  bestsellers: "from-gray-700 to-gray-900",
  jerseys: "from-blue-600 to-blue-800",
  "t-shirts": "from-red-600 to-red-800",
  legends: "from-yellow-600 to-yellow-800",
  "kpl-teams": "from-emerald-600 to-emerald-800",
  "national-team": "from-red-700 to-green-800",
  international: "from-purple-600 to-purple-800",
};

export default function CategoryCircles({
  categories,
}: CategoryCirclesProps) {
  return (
    <section className="bg-black py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex gap-4 sm:gap-6 overflow-x-auto scrollbar-hide pb-4 justify-start sm:justify-center">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className="flex-shrink-0 flex flex-col items-center gap-2 group"
            >
              <div
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br ${
                  categoryColors[cat.slug] || "from-gray-600 to-gray-800"
                } flex items-center justify-center group-hover:scale-105 transition-transform duration-300 ring-2 ring-gray-700 group-hover:ring-green-600`}
              >
                <span className="text-white text-[10px] sm:text-xs font-bold text-center px-2 leading-tight">
                  {cat.name}
                </span>
              </div>
              <span className="text-white text-[10px] sm:text-xs tracking-wider text-center whitespace-nowrap">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
