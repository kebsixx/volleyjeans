"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-volley-white">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-volley-dark mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-600 text-lg">
            Last updated: December 21, 2025
          </p>
        </div>

        {/* Introduction */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At Volley Jeans, we are committed to protecting your privacy and
              ensuring the security of your personal information. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website and make purchases.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Please read this privacy policy carefully. If you do not agree
              with the terms of this privacy policy, please do not access the
              site.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              1. Information We Collect
            </h2>

            <h3 className="text-2xl font-bold text-volley-dark mb-4 mt-8">
              Personal Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              We may collect personal information that you voluntarily provide
              to us when you:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Register for an account</li>
              <li>Place an order</li>
              <li>Subscribe to our newsletter</li>
              <li>Contact us with inquiries</li>
              <li>Participate in surveys or promotions</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-4">
              This information may include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Name and contact information (email, phone, address)</li>
              <li>Billing and shipping information</li>
              <li>
                Payment information (processed securely through our payment
                provider)
              </li>
              <li>Order history and preferences</li>
              <li>Account credentials</li>
            </ul>

            <h3 className="text-2xl font-bold text-volley-dark mb-4 mt-8">
              Automatically Collected Information
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              When you visit our website, we automatically collect certain
              information about your device, including:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Referring website</li>
              <li>Pages viewed and time spent on pages</li>
              <li>Click patterns and navigation data</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Process and fulfill your orders</li>
              <li>Communicate with you about your orders and account</li>
              <li>
                Send promotional emails and newsletters (with your consent)
              </li>
              <li>Improve our website and customer service</li>
              <li>Personalize your shopping experience</li>
              <li>Prevent fraud and enhance security</li>
              <li>Comply with legal obligations</li>
              <li>Analyze website usage and trends</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              3. Information Sharing and Disclosure
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third
              parties. We may share your information with:
            </p>

            <h3 className="text-xl font-bold text-volley-dark mb-4 mt-6">
              Service Providers
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              We work with trusted third-party service providers who assist us
              in operating our website, conducting business, and serving our
              customers. These providers include payment processors, shipping
              companies, email service providers, and analytics services.
            </p>

            <h3 className="text-xl font-bold text-volley-dark mb-4 mt-6">
              Legal Requirements
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              We may disclose your information when required by law or to
              protect our rights, property, or safety, or that of others.
            </p>

            <h3 className="text-xl font-bold text-volley-dark mb-4 mt-6">
              Business Transfers
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              In the event of a merger, acquisition, or sale of assets, your
              information may be transferred to the acquiring entity.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              4. Cookies and Tracking Technologies
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We use cookies and similar tracking technologies to enhance your
              browsing experience, analyze website traffic, and understand user
              preferences. You can control cookie settings through your browser,
              but disabling cookies may limit certain features of our website.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Types of cookies we use:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>
                <strong>Essential Cookies:</strong> Necessary for website
                functionality
              </li>
              <li>
                <strong>Performance Cookies:</strong> Help us understand how
                visitors use our site
              </li>
              <li>
                <strong>Functionality Cookies:</strong> Remember your
                preferences
              </li>
              <li>
                <strong>Marketing Cookies:</strong> Track your activity to
                deliver relevant ads
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              5. Data Security
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We implement industry-standard security measures to protect your
              personal information from unauthorized access, disclosure,
              alteration, or destruction. These measures include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>SSL encryption for data transmission</li>
              <li>Secure servers and databases</li>
              <li>Regular security audits</li>
              <li>Restricted access to personal information</li>
              <li>Employee training on data protection</li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              However, no method of transmission over the internet is 100%
              secure. While we strive to protect your information, we cannot
              guarantee absolute security.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              6. Your Rights and Choices
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>
                <strong>Access:</strong> Request a copy of your personal
                information
              </li>
              <li>
                <strong>Correction:</strong> Update or correct inaccurate
                information
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your personal
                information
              </li>
              <li>
                <strong>Opt-out:</strong> Unsubscribe from marketing
                communications
              </li>
              <li>
                <strong>Data Portability:</strong> Receive your data in a
                portable format
              </li>
              <li>
                <strong>Object:</strong> Object to certain processing of your
                data
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              To exercise these rights, please contact us at{" "}
              <a
                href="mailto:privacy@volleyjeans.com"
                className="text-volley-red hover:underline font-semibold">
                privacy@volleyjeans.com
              </a>
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              7. Children's Privacy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our website is not intended for children under the age of 13. We
              do not knowingly collect personal information from children. If
              you are a parent or guardian and believe your child has provided
              us with personal information, please contact us, and we will
              delete such information.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              8. International Data Transfers
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Your information may be transferred to and processed in countries
              other than your country of residence. These countries may have
              different data protection laws. By using our website, you consent
              to such transfers.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              9. Third-Party Links
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices or content of these external
              sites. We encourage you to review their privacy policies before
              providing any personal information.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              10. Changes to This Privacy Policy
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or legal requirements. We will notify you
              of any material changes by posting the updated policy on this page
              and updating the "Last updated" date. Your continued use of our
              website after such changes constitutes acceptance of the updated
              policy.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              11. Contact Us
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              If you have any questions, concerns, or requests regarding this
              Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-white p-6 rounded-2xl">
              <p className="text-gray-600 mb-2">
                <strong className="text-volley-dark">Email:</strong>{" "}
                <a
                  href="mailto:privacy@volleyjeans.com"
                  className="text-volley-red hover:underline">
                  privacy@volleyjeans.com
                </a>
              </p>
              <p className="text-gray-600 mb-2">
                <strong className="text-volley-dark">Address:</strong> 123
                Fashion Street, Style City, SC 12345
              </p>
              <p className="text-gray-600">
                <strong className="text-volley-dark">Phone:</strong> +1 (555)
                123-4567
              </p>
            </div>
          </section>

          {/* Navigation Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-volley-red hover:text-red-600 font-bold transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6" />
                </svg>
                Back to Home
              </Link>
              <Link
                href="/terms"
                className="text-gray-600 hover:text-volley-red font-semibold transition-colors">
                View Terms of Service →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
