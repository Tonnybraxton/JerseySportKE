import HeroSection from "@/components/HeroSection";
import CategoryCircles from "@/components/CategoryCircles";
import ProductCard from "@/components/ProductCard";
import UpcomingMatches from "@/components/UpcomingMatches";
import ReviewsSection from "@/components/ReviewsSection";
import FeaturedCountdown from "@/components/FeaturedCountdown";
import { categories, products, upcomingMatches, reviews } from "@/lib/data";
import Link from "next/link";

export default function Home() {
  const bestsellers = products.filter(
    (p) => p.badge === "BESTSELLER" || p.badge === "HOT" || p.badge === "NEW"
  );
  const legends = products.filter((p) => p.category === "legends");

  return (
    <>
      {/* Category circles */}
      <CategoryCircles categories={categories} />

      {/* Hero: Kenya Heritage */}
      <HeroSection
        title="KENYAN FOOTBALL HERITAGE"
        subtitle="The entire history of Kenyan football, in one collection. From Harambee Stars to the KPL's greatest. Available now."
        ctaText="SHOP NOW"
        ctaHref="/products"
        bgGradient="from-gray-900 via-green-900 to-gray-900"
      />

      {/* Hero: Legends Collection */}
      <HeroSection
        title="LEGENDS COLLECTION"
        subtitle="Wanyama. Mariga. Olunga. The careers of Kenya's greatest, immortalized in jersey form."
        ctaText="SHOP LEGENDS"
        ctaHref="/products?category=legends"
        bgGradient="from-gray-900 via-yellow-900/40 to-gray-900"
      />

      {/* Bestsellers Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-4 h-4 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-semibold tracking-wider">
              SEE 2,500+ 5-STAR REVIEWS
            </span>
          </div>
          <h2 className="text-center text-2xl sm:text-3xl font-black tracking-tight mb-10">
            BESTSELLERS
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured countdown section */}
      <FeaturedCountdown targetDate={upcomingMatches[0].date} />

      {/* Upcoming Matches */}
      <UpcomingMatches matches={upcomingMatches} />

      {/* Football Moments Section */}
      <section className="py-16 sm:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                KENYA&apos;S GREATEST MOMENTS — MADE TIMELESS.
              </h2>
              <p className="text-gray-600 mt-4 text-sm leading-relaxed">
                We turn your favourite Kenyan football moments into pieces
                designed and crafted to last forever. From CECAFA triumphs to
                AFCON qualifications, from the Mashemeji Derby to Olunga&apos;s
                record-breaking goals.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 mt-6 text-sm font-semibold tracking-wider hover:text-green-700 transition-colors"
              >
                SHOP ALL
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
            <div>
              <h3 className="text-xl font-black tracking-tight mb-6">
                LEGENDS COLLECTION
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                The entire career of your favourite Kenyan player, in one
                jersey.
              </p>
              <Link
                href="/products?category=legends"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-wider hover:text-green-700 transition-colors"
              >
                SHOP LEGENDS
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </div>
          </div>

          {/* Legends products grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {legends.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSection reviews={reviews} />
    </>
  );
}
