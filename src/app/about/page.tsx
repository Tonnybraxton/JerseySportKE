import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us - JerseySport KE",
  description:
    "Learn about JerseySport KE — Kenya's premier football jersey store, celebrating Kenyan football heritage from Nairobi.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="bg-gradient-to-r from-gray-900 via-green-900 to-gray-900 text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            OUR STORY
          </h1>
          <p className="text-gray-300 text-sm sm:text-base mt-6 max-w-2xl mx-auto leading-relaxed">
            Kenya&apos;s greatest football moments, made timeless.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="prose prose-lg max-w-none">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black mb-4">WHO WE ARE</h2>
              <p className="text-gray-600 leading-relaxed">
                JerseySport KE was born from a simple belief: Kenyan football
                deserves world-class merchandise. Based in Nairobi, we create
                premium quality jerseys that celebrate the rich history and
                passionate culture of Kenyan football.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-4">OUR MISSION</h2>
              <p className="text-gray-600 leading-relaxed">
                From the legendary Mashemeji Derby between Gor Mahia and AFC
                Leopards, to the Harambee Stars&apos; quest for AFCON glory, to
                the incredible journeys of legends like Victor Wanyama,
                McDonald Mariga, and Michael Olunga — we turn these moments
                into pieces you can wear with pride.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-4">QUALITY & CRAFT</h2>
              <p className="text-gray-600 leading-relaxed">
                Every jersey is crafted with premium performance fabrics,
                designed for both match days at Kasarani and everyday wear. We
                obsess over every detail — from the stitching to the colours to
                the cultural symbols that make each piece uniquely Kenyan.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-4">NATIONWIDE DELIVERY</h2>
              <p className="text-gray-600 leading-relaxed">
                We deliver across Kenya — from Nairobi to Mombasa, Kisumu to
                Eldoret, and everywhere in between. Free shipping on orders over
                KES 5,000. Your jersey, delivered to your door.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-8 mt-12">
              <h2 className="text-2xl font-black mb-4">JOIN THE MOVEMENT</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We&apos;re more than a store — we&apos;re a community of
                passionate Kenyan football fans. Follow us on social media and
                be the first to know about new drops, restocks, and exclusive
                releases.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-black text-white px-8 py-3 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
              >
                SHOP NOW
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
        </div>
      </div>
    </>
  );
}
