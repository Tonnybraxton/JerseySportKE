import Link from "next/link";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  bgGradient?: string;
  dark?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  ctaText,
  ctaHref,
  bgGradient = "from-gray-900 via-green-900 to-gray-900",
  dark = true,
}: HeroSectionProps) {
  const textColor = dark ? "text-white" : "text-gray-900";

  return (
    <section
      className={`relative bg-gradient-to-r ${bgGradient} overflow-hidden`}
    >
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 sm:py-32 text-center">
        <h1
          className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight ${textColor}`}
        >
          {title}
        </h1>
        <p
          className={`mt-4 text-sm sm:text-base max-w-2xl mx-auto ${
            dark ? "text-gray-300" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
        <Link
          href={ctaHref}
          className={`inline-flex items-center gap-2 mt-8 px-8 py-3 border-2 ${
            dark
              ? "border-white text-white hover:bg-white hover:text-gray-900"
              : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
          } text-sm font-semibold tracking-wider transition-all duration-300`}
        >
          {ctaText}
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
    </section>
  );
}
