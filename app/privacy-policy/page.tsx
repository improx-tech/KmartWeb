import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | K Mart Baramati',
  description: 'Learn how K Mart Baramati collects, uses, shares, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 text-gray-800">
      <nav className="text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-[#E11A22]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">Privacy Policy</span>
      </nav>

      <h1 className="text-2xl sm:text-3xl font-bold text-[#07182E] mb-2">Privacy Policy</h1>
      <p className="text-xs text-gray-400 mb-8">Effective Date: December 3, 2026 | Last Updated: December 2026</p>

      <div className="space-y-8 text-sm leading-relaxed text-gray-700">

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">1. Identity &amp; Contact Details</h2>
          <p>
            This Privacy Policy describes how <strong>K Mart Baramati</strong> collects, uses, stores, and protects your personal information when you use our website and mobile application.
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Legal Business Name:</strong> K Mart Baramati</li>
            <li><strong>Registered Address:</strong> Baramati - Nira Rd, Yashwant Nagar, Kasba, Baramati, Maharashtra 413102</li>
            <li>
              <strong>Grievance Contact Email:</strong>{' '}
              <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">2. Categories of Data Collected</h2>
          <p>We collect the following categories of data when you register, browse, or place orders on our platform:</p>
          <ul className="list-disc pl-5 space-y-2 mt-2">
            <li>
              <strong>Account &amp; Identity Data:</strong> Name, email address, phone number, and password/authentication tokens (including Sign in with Apple and Google Sign-In).
            </li>
            <li>
              <strong>Transaction &amp; Order Data:</strong> Billing and shipping addresses, items purchased, order history, return/refund records, and GST/tax details if applicable.
            </li>
            <li>
              <strong>Payment Information:</strong> Card, UPI, and bank details are processed directly by PCI-DSS compliant payment gateways (such as Razorpay, Stripe, Apple Pay, and HDFC Smart Gateway). We only store transaction IDs and payment status—never raw card numbers or sensitive banking credentials.
            </li>
            <li>
              <strong>Device, Usage &amp; Diagnostics:</strong> IP address, device model, operating system version, app crash logs, analytics events, and push notification tokens.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">3. Purpose of Data Collection</h2>
          <p>We use your personal data strictly for the following purposes:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Order processing, payment verification, and shipping/delivery fulfillment.</li>
            <li>Customer support and sending order status notifications.</li>
            <li>Fraud prevention, security monitoring, and app performance improvement.</li>
          </ul>
          <p className="mt-3">
            <strong>Promotional &amp; Marketing Communications:</strong> Separately, we may send you promotional offers, discounts, and marketing updates. Receiving promotional communications is optional, and you can opt out at any time via your account settings, the unsubscribe link, or by contacting us at{' '}
            <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">4. Third-Party Sharing &amp; Equal Protection</h2>
          <p>
            We do not sell or rent your personal data. We share necessary data only with trusted service providers that enable core app functionality:
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>2Factor Authentication:</strong> For OTP-based verification and account security.</li>
            <li><strong>HDFC Smart Gateway:</strong> For secure payment processing and transaction verification.</li>
            <li><strong>Cloud Hosting &amp; Distribution Platforms:</strong> Hostinger, Google Play Store, and Apple App Store for hosting, app delivery, and infrastructure support.</li>
          </ul>
          <p className="mt-3">
            <strong>Equal Protection Clause:</strong> Any third party receiving user data is contractually required to provide the same or equal level of data protection as described in this Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">5. Data Retention Policy</h2>
          <p>
            We retain your personal data for as long as your account remains active. Transaction and invoice records may be retained longer where required by applicable tax, accounting, or consumer protection laws.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">6. User Rights &amp; Account Deletion</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Access, Correction &amp; Withdrawal of Consent:</strong> You can access, correct, or withdraw consent for your personal data at any point by updating your profile or deleting your account.
            </li>
            <li>
              <strong>In-App Account Deletion:</strong> You can delete your account and personal data directly inside the app (through your Profile / Account Settings). You may also reach out to{' '}
              <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a> for assistance.
            </li>
            <li>
              <strong>Effect on Pending Orders &amp; Legal Records:</strong> Upon account deletion, your personal profile data is removed. Any active or pending orders will either be completed or cancelled and refunded as applicable prior to final closure, while transaction and invoice records required by tax, accounting, or consumer laws will be retained solely for the legally mandated period.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">7. Security Measures &amp; Children&apos;s Privacy</h2>
          <p>
            We implement industry-standard technical and organizational security measures, including encrypted communications and access controls, to protect your personal data against unauthorized access, alteration, or disclosure.
          </p>
          <p className="mt-2">
            <strong>Children&apos;s Privacy:</strong> The minimum age to use our app is <strong>8+</strong>. We do not knowingly collect personal data from children under this age. If we become aware that a child under 8 has provided personal data, we will take steps to delete such information promptly.
          </p>
        </section>

        <section>
          <h2 className="text-base font-bold text-[#07182E] mb-2">8. Policy Updates &amp; Contact</h2>
          <p>
            We may update this Privacy Policy from time to time. Users will be notified of any material changes through <strong>in-app notifications</strong>, and the updated Effective Date will be reflected at the top of this page.
          </p>
          <p className="mt-2">
            For any privacy-related queries or grievances, please contact our Grievance Officer at{' '}
            <a href="mailto:kmart4531@gmail.com" className="text-[#E11A22] hover:underline">kmart4531@gmail.com</a>{' '}
            or write to K Mart Baramati, Baramati - Nira Rd, Yashwant Nagar, Kasba, Baramati, Maharashtra 413102.
          </p>
        </section>

      </div>
    </main>
  );
}
