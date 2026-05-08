import type { Metadata } from "next";
import FAQAccordion from "./FAQAccordion";

export const metadata: Metadata = {
  title: "FAQ - JerseySport KE",
  description:
    "Frequently asked questions about JerseySport KE orders, shipping, returns, and sizing.",
};

const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Within Nairobi: 1-2 business days. Rest of Kenya: 3-5 business days. We use trusted courier services to ensure your jersey arrives safely.",
  },
  {
    question: "What are the shipping costs?",
    answer:
      "Free shipping on all orders over KES 5,000. For orders under KES 5,000, shipping is KES 300 within Nairobi and KES 500 for the rest of Kenya.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept M-Pesa, Airtel Money, Visa, Mastercard, and bank transfers. M-Pesa is our most popular payment method — pay via Paybill or Till Number.",
  },
  {
    question: "Can I return or exchange a jersey?",
    answer:
      "Yes! We offer free returns and exchanges within 14 days of delivery. The jersey must be unworn with original tags attached. Contact us via WhatsApp or email to initiate a return.",
  },
  {
    question: "How do I find my size?",
    answer:
      "Our jerseys follow standard sizing. We recommend ordering your usual size for a regular fit, or sizing up for a looser fit. Check our size guide on each product page for detailed measurements in centimeters.",
  },
  {
    question: "Are these official jerseys?",
    answer:
      "JerseySport KE creates premium heritage and concept jerseys that celebrate Kenyan football culture. They are high-quality fan-made designs, not official match-day kits.",
  },
  {
    question: "Do you do custom jerseys?",
    answer:
      "Yes! We offer custom name and number printing on select jerseys. Add your customization request in the order notes, or contact us on WhatsApp for bulk/custom orders.",
  },
  {
    question: "What is a pre-order?",
    answer:
      "Some limited-edition jerseys are available for pre-order before they ship. Pre-orders ship within 2-4 weeks. You'll receive a confirmation email with tracking when your order ships.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Currently, we primarily ship within Kenya. International shipping to East Africa (Uganda, Tanzania, Rwanda) is available on request. Contact us for a shipping quote.",
  },
  {
    question: "How can I track my order?",
    answer:
      "Once your order ships, you'll receive an SMS and email with a tracking number. You can also contact us on WhatsApp at +254 700 123 456 for order updates.",
  },
];

export default function FAQPage() {
  return (
    <>
      <div className="bg-black text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            FAQ
          </h1>
          <p className="text-gray-400 text-sm mt-3">
            Everything you need to know about JerseySport KE
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <FAQAccordion faqs={faqs} />
      </div>
    </>
  );
}
