"use client";

import Link from "next/link";
import CountdownTimer from "./CountdownTimer";

interface FeaturedCountdownProps {
  targetDate: string;
}

export default function FeaturedCountdown({
  targetDate,
}: FeaturedCountdownProps) {
  return (
    <section className="bg-gradient-to-r from-gray-900 via-red-900/40 to-gray-900 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          MASHEMEJI DERBY SPECIAL EDITION
        </h2>
        <p className="text-gray-300 text-sm mt-4 max-w-lg mx-auto">
          Limited edition split jersey celebrating the greatest rivalry in
          Kenyan football. Available the moment the whistle blows:
        </p>
        <div className="mt-8 text-white">
          <CountdownTimer targetDate={targetDate} />
        </div>
        <Link
          href="/products/mashemeji-derby-special-edition"
          className="inline-flex items-center gap-2 mt-8 px-8 py-3 border-2 border-white text-white text-sm font-semibold tracking-wider hover:bg-white hover:text-gray-900 transition-all duration-300"
        >
          VIEW NOW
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
