import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Terms & Conditions | K Mart Baramati',
  description: 'Read the Terms and Conditions for using and shopping on the K Mart Baramati app and website.',
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
      <nav className="text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-[#E11A22]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">Terms &amp; Conditions</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold text-[#07182E] mb-2">Terms &amp; Conditions</h1>
      <p className="text-xs text-gray-400 mb-8">Effective Date: December 3, 2026 | Last Updated: December 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-gray-700">

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">1. Acceptance &amp; Eligibility</h2>
          <p>
            By creating an account, accessing our platform, or placing an order with <strong>K Mart Baramati</strong>, you agree to be bound by these Terms &amp; Conditions. You must meet the minimum age requirement of <strong>8+</strong> to use the app and enter into a binding purchase contract (with parental or guardian supervision where required by law).
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">2. Account Responsibilities &amp; Termination</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You are responsible for keeping your login credentials secure and confidential, and for all activities that occur under your account.</li>
            <li>You agree to provide accurate, complete, and up-to-date shipping and contact details when registering or placing an order.</li>
            <li>We reserve the right to suspend or terminate accounts for suspected fraud, abuse, misuse, or violation of these Terms.</li>
            <li>You may delete your account at any time directly inside the app or by contacting us.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">3. Product Listings, Pricing &amp; Taxes</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Product colors and images displayed on our platform may vary slightly depending on your device screen and display settings.</li>
            <li>Prices are subject to change prior to order confirmation. A clear breakdown of applicable taxes (such as GST) and shipping fees will be shown before you place your order.</li>
            <li>We reserve the right to cancel any order due to pricing errors, typographical mistakes, or stock unavailability, in which case a full refund will be issued.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">4. Orders, Payments &amp; Promotions</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Placing an order at checkout constitutes an offer to purchase. A binding contract of sale is formed only upon order confirmation/dispatch by K Mart Baramati, not merely upon checkout submission.</li>
            <li>Accepted payment methods include UPI, cards, net banking (processed securely via HDFC Smart Gateway and supported gateways), and Cash on Delivery (COD) where available.</li>
            <li>In the event of a failed payment transaction, the order will not be confirmed; any debited amount from a failed transaction will be automatically reversed according to banking timelines.</li>
            <li>Promo codes and coupons are non-transferable, valid for single use unless otherwise stated, subject to expiration dates, and cannot be exchanged for cash.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">5. Shipping, Delivery &amp; Risk of Loss</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Estimated delivery timelines correspond to the delivery time or date slot selected by you during checkout.</li>
            <li>If a delivery attempt fails due to an incorrect address or an unreachable phone number, the delivery will be marked as failed and a refund will be initiated.</li>
            <li>Risk of loss and title for purchased items pass to you upon successful delivery to your specified address.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">6. Cancellations, Returns, Refunds &amp; Exchanges</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Orders may be cancelled before dispatch through your order history or by contacting customer support.</li>
            <li>Eligible items may be returned or exchanged if unused, in original condition, and with original tags and packaging intact. Non-returnable items (such as personal hygiene products, perishables, or opened consumables) are excluded from returns.</li>
            <li>Approved refunds are processed back to your original payment method within <strong>5–7 business days</strong>.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">7. Intellectual Property &amp; User Content</h2>
          <p>
            All content on this platform—including the K Mart Baramati name, logos, app design, text, and product photos—is the intellectual property of K Mart Baramati and may not be reproduced or distributed without prior written permission.
          </p>
          <p className="mt-2">
            If you submit product reviews, ratings, or photos, you grant K Mart Baramati a non-exclusive, royalty-free, worldwide license to use, display, and reproduce that content in connection with our services.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">8. Limitation of Liability &amp; Disclaimers</h2>
          <p>
            Our app and services are provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis without warranties of uninterrupted availability. To the maximum extent permitted by applicable consumer laws, K Mart Baramati&apos;s total liability for any claim arising out of an order or use of the platform is limited to the amount paid for the disputed order.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">9. Apple-Specific Clause</h2>
          <p>
            This agreement is solely between you and <strong>K Mart Baramati</strong>—not Apple Inc. Apple is not responsible for the app, its content, order fulfillment, or customer support.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">10. Governing Law &amp; Contact Us</h2>
          <p>
            These Terms &amp; Conditions are governed by the laws of India, with exclusive jurisdiction in the courts of Baramati, Maharashtra.
          </p>
          <p className="mt-2">
            For any questions regarding these Terms, please contact <strong>K Mart Baramati</strong> at{' '}
            <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a>{' '}
            or visit us at Baramati - Nira Rd, Yashwant Nagar, Kasba, Baramati, Maharashtra 413102.
          </p>
        </section>

      </div>
    </main>
  );
}
