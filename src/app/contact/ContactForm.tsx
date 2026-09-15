"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-green-50 rounded-xl p-8 flex flex-col items-center justify-center text-center">
        <svg
          className="w-12 h-12 text-green-700 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <h3 className="font-bold text-lg">Message Sent!</h3>
        <p className="text-sm text-gray-600 mt-2">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-black mb-6">SEND A MESSAGE</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              First Name
            </label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-700"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Last Name
            </label>
            <input
              type="text"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-700"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Email</label>
          <input
            type="email"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-700"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Subject</label>
          <select className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-700 bg-white">
            <option>Order Inquiry</option>
            <option>Sizing Help</option>
            <option>Returns & Exchanges</option>
            <option>Partnership / Sponsorship</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1.5">Message</label>
          <textarea
            required
            rows={5}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-700 resize-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-4 text-sm font-bold tracking-wider hover:bg-gray-800 transition-colors"
        >
          SEND MESSAGE
        </button>
      </form>
    </div>
  );
}
