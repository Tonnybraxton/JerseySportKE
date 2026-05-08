"use client";

import { useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-gray-200">
      {faqs.map((faq, index) => (
        <div key={index}>
          <button
            className="w-full flex items-center justify-between py-5 text-left"
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
          >
            <span className="text-sm font-semibold pr-4">{faq.question}</span>
            <svg
              className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${
                openIndex === index ? "rotate-45" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>
          {openIndex === index && (
            <div className="pb-5">
              <p className="text-sm text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
