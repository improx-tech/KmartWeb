import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'About Us | K Mart Baramati',
  description: 'Learn about K Mart Baramati — your trusted local supermarket for groceries, dairy, snacks, household, and personal care essentials.',
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
      <nav className="text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-[#E11A22]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">About Us</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold text-[#07182E] mb-2">About K Mart Baramati</h1>
      <p className="text-xs text-gray-400 mb-8">Your trusted local supermarket in Baramati</p>

      <div className="space-y-8 text-sm leading-relaxed text-gray-700">

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">Who We Are</h2>
          <p>
            <strong>K Mart Baramati</strong> is your neighborhood supermarket committed to bringing quality everyday essentials right to your doorstep. From fresh groceries, dairy, and snacks to household supplies and personal care products, we make daily shopping simple, reliable, and affordable for families across Baramati.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">What We Offer</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Wide Selection:</strong> Groceries, staples, dairy, beverages, snacks, household care, and personal care essentials.</li>
            <li><strong>Convenient Delivery:</strong> Choose your preferred delivery date and time slot at checkout.</li>
            <li><strong>Trusted Quality &amp; Fair Pricing:</strong> Transparent pricing with clear GST and delivery breakdowns before you place an order.</li>
            <li><strong>Seamless Checkout:</strong> Pay securely via UPI, cards, net banking, or Cash on Delivery where available.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">Visit or Contact Us</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Store Name:</strong> K Mart Baramati</li>
            <li><strong>Address:</strong> Baramati - Nira Rd, Yashwant Nagar, Kasba, Baramati, Maharashtra 413102</li>
            <li><strong>Store Hours:</strong> Open daily, 9:00 AM – 9:00 PM</li>
            <li>
              <strong>Phone:</strong>{' '}
              <a href="tel:+919975040003" className="text-[#E11A22] hover:underline">+91 99750 40003</a>
            </li>
            <li>
              <strong>Email:</strong>{' '}
              <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a>
            </li>
          </ul>
        </section>

      </div>
    </main>
  );
}
