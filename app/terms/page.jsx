"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-volley-white">
      <Navbar />

      <main className="max-w-4xl mx-auto px-6 md:px-12 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-volley-dark mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-600 text-lg">
            Last updated: December 21, 2025
          </p>
        </div>

        {/* Introduction */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-12">
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Welcome to Volley Jeans. These Terms of Service ("Terms") govern
              your access to and use of our website, products, and services. By
              accessing or using our website, you agree to be bound by these
              Terms.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Please read these Terms carefully before using our services. If
              you do not agree to these Terms, you may not access or use our
              website.
            </p>
          </section>

          {/* Section 1 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              1. Acceptance of Terms
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              By creating an account, placing an order, or otherwise using our
              website, you acknowledge that you have read, understood, and agree
              to be bound by these Terms, as well as our Privacy Policy.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to modify these Terms at any time. Changes
              will be effective immediately upon posting. Your continued use of
              our website after changes are posted constitutes acceptance of the
              modified Terms.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              2. Eligibility
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              You must be at least 18 years old to use our website and make
              purchases. By using our services, you represent and warrant that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>You are at least 18 years of age</li>
              <li>
                You have the legal capacity to enter into binding contracts
              </li>
              <li>All information you provide is accurate and complete</li>
              <li>You will maintain the accuracy of such information</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              3. Account Registration
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              To access certain features of our website, you may need to create
              an account. When creating an account, you agree to:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and promptly update your account information</li>
              <li>Keep your password secure and confidential</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>
                Accept responsibility for all activities under your account
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to suspend or terminate accounts that violate
              these Terms or are used for fraudulent or illegal activities.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              4. Product Information and Availability
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We strive to provide accurate product descriptions, images, and
              pricing. However:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>
                Product colors may vary slightly from images due to screen
                settings
              </li>
              <li>
                We do not warrant that product descriptions are accurate or
                complete
              </li>
              <li>
                Pricing and availability are subject to change without notice
              </li>
              <li>We reserve the right to limit quantities or refuse orders</li>
              <li>We may discontinue products at any time</li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              If a product is listed at an incorrect price due to an error, we
              reserve the right to refuse or cancel orders placed at that price.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              5. Orders and Payment
            </h2>

            <h3 className="text-2xl font-bold text-volley-dark mb-4 mt-8">
              Order Acceptance
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Your receipt of an order confirmation does not constitute our
              acceptance of your order. We reserve the right to accept or reject
              any order for any reason, including product availability, errors
              in pricing or product information, or suspected fraud.
            </p>

            <h3 className="text-2xl font-bold text-volley-dark mb-4 mt-8">
              Payment
            </h3>
            <p className="text-gray-600 leading-relaxed mb-4">
              By providing payment information, you represent and warrant that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>You are authorized to use the payment method provided</li>
              <li>The information you provide is accurate and complete</li>
              <li>You will pay all charges at the prices in effect</li>
              <li>You authorize us to charge your payment method</li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              All payments are processed securely through our third-party
              payment providers. We do not store your complete payment
              information on our servers.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              6. Shipping and Delivery
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We will make reasonable efforts to deliver products within the
              estimated timeframe. However:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Delivery times are estimates and not guaranteed</li>
              <li>
                We are not responsible for delays caused by shipping carriers
              </li>
              <li>Risk of loss passes to you upon delivery to the carrier</li>
              <li>
                You are responsible for providing accurate shipping information
              </li>
              <li>
                Additional shipping charges may apply for certain locations
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              7. Returns and Refunds
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We want you to be satisfied with your purchase. Our return policy
              includes:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>30-day return window from date of delivery</li>
              <li>Items must be unworn, unwashed, and in original condition</li>
              <li>Original tags and packaging must be intact</li>
              <li>Proof of purchase is required</li>
              <li>Sale items may not be eligible for return</li>
              <li>Custom or personalized items are final sale</li>
            </ul>
            <p className="text-gray-600 leading-relaxed mb-4">
              Refunds will be processed to the original payment method within
              5-10 business days after we receive and inspect the returned item.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Return shipping costs are the responsibility of the customer
              unless the return is due to our error or a defective product.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              8. Intellectual Property
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              All content on our website, including but not limited to text,
              graphics, logos, images, and software, is the property of Volley
              Jeans or its licensors and is protected by copyright, trademark,
              and other intellectual property laws.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">You may not:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>
                Reproduce, distribute, or display any content without permission
              </li>
              <li>
                Use our trademarks or brand elements without authorization
              </li>
              <li>Create derivative works from our content</li>
              <li>Remove or alter any copyright or proprietary notices</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              9. Prohibited Uses
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              You agree not to use our website for any unlawful purpose or in
              any way that could damage, disable, or impair our services.
              Prohibited activities include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>Using the website for fraudulent purposes</li>
              <li>Attempting to gain unauthorized access to our systems</li>
              <li>Interfering with other users' use of the website</li>
              <li>Uploading viruses or malicious code</li>
              <li>Scraping or data mining without permission</li>
              <li>Impersonating others or providing false information</li>
              <li>Violating any applicable laws or regulations</li>
            </ul>
          </section>

          {/* Section 10 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              10. User Content
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              If you submit reviews, comments, or other content to our website,
              you grant us a non-exclusive, royalty-free, perpetual, worldwide
              license to use, reproduce, modify, and display such content.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              You represent that:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-600 mb-6 ml-4">
              <li>You own or have rights to the content you submit</li>
              <li>Your content does not violate any third-party rights</li>
              <li>
                Your content does not contain offensive or illegal material
              </li>
            </ul>
            <p className="text-gray-600 leading-relaxed">
              We reserve the right to remove any content that violates these
              Terms or is otherwise objectionable.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              11. Disclaimers and Limitation of Liability
            </h2>

            <h3 className="text-xl font-bold text-volley-dark mb-4 mt-6">
              Disclaimer of Warranties
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our website and products are provided "as is" without warranties
              of any kind, either express or implied. We do not warrant that our
              website will be uninterrupted, error-free, or secure.
            </p>

            <h3 className="text-xl font-bold text-volley-dark mb-4 mt-6">
              Limitation of Liability
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              To the fullest extent permitted by law, Volley Jeans shall not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages arising from your use of our website or products.
              Our total liability shall not exceed the amount you paid for the
              product giving rise to the claim.
            </p>
          </section>

          {/* Section 12 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              12. Indemnification
            </h2>
            <p className="text-gray-600 leading-relaxed">
              You agree to indemnify and hold harmless Volley Jeans, its
              officers, directors, employees, and agents from any claims,
              damages, losses, liabilities, and expenses (including legal fees)
              arising from your use of our website, violation of these Terms, or
              infringement of any third-party rights.
            </p>
          </section>

          {/* Section 13 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              13. Dispute Resolution
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Any disputes arising from these Terms or your use of our website
              shall be resolved through binding arbitration in accordance with
              the rules of the American Arbitration Association.
            </p>
            <p className="text-gray-600 leading-relaxed">
              You agree to waive any right to a jury trial or to participate in
              a class action lawsuit.
            </p>
          </section>

          {/* Section 14 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              14. Governing Law
            </h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms shall be governed by and construed in accordance with
              the laws of the State of California, without regard to its
              conflict of law provisions.
            </p>
          </section>

          {/* Section 15 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              15. Severability
            </h2>
            <p className="text-gray-600 leading-relaxed">
              If any provision of these Terms is found to be invalid or
              unenforceable, the remaining provisions shall continue in full
              force and effect.
            </p>
          </section>

          {/* Section 16 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              16. Entire Agreement
            </h2>
            <p className="text-gray-600 leading-relaxed">
              These Terms, together with our Privacy Policy, constitute the
              entire agreement between you and Volley Jeans regarding your use
              of our website and supersede all prior agreements.
            </p>
          </section>

          {/* Section 17 */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-volley-dark mb-6">
              17. Contact Information
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              If you have any questions or concerns about these Terms of
              Service, please contact us:
            </p>
            <div className="bg-white p-6 rounded-2xl">
              <p className="text-gray-600 mb-2">
                <strong className="text-volley-dark">Email:</strong>{" "}
                <a
                  href="mailto:support@volleyjeans.com"
                  className="text-volley-red hover:underline">
                  support@volleyjeans.com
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

          {/* Acknowledgment */}
          <section className="mb-12">
            <div className="bg-volley-red bg-opacity-10 border-l-4 border-volley-red p-6 rounded-r-2xl">
              <p className="text-gray-700 font-semibold mb-2">
                By using our website, you acknowledge that you have read and
                understood these Terms of Service and agree to be bound by them.
              </p>
              <p className="text-gray-600">Last Updated: December 21, 2025</p>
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
                href="/privacy"
                className="text-gray-600 hover:text-volley-red font-semibold transition-colors">
                View Privacy Policy →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
