"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-volley-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-volley-dark">
          <Image
            src="https://images.unsplash.com/photo-1604176354204-9268737828e4?w=1600&auto=format&fit=crop&q=80"
            alt="Volley Jeans Story"
            fill
            className="object-cover opacity-40"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
            About Volley
          </h1>
          <p className="text-xl md:text-2xl text-volley-white leading-relaxed">
            Crafting premium denim for the bold and fearless since day one
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-volley-dark mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
                Volley Jeans was born from a passion for authentic streetwear
                and a commitment to quality craftsmanship. We believe that great
                denim is more than just fabric—it's an expression of
                individuality and style.
              </p>
              <p>
                Every pair of Volley jeans is designed with meticulous attention
                to detail, combining timeless silhouettes with contemporary
                comfort. From the first sketch to the final stitch, we pour our
                heart into creating pieces that stand the test of time.
              </p>
              <p>
                Our mission is simple: to provide premium denim that empowers
                people to express themselves confidently, whether they're
                hitting the streets or making a statement.
              </p>
            </div>
          </div>
          <div className="relative h-100 md:h-125 rounded-3xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1645380672072-43f44d5ee29d?w=500&auto=format&fit=crop&q=60"
              alt="Volley Workshop"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-volley-dark py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-black text-white text-center mb-16">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-volley-red rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Quality First
              </h3>
              <p className="text-gray-300">
                We source only the finest materials and work with skilled
                artisans to ensure every piece meets our high standards.
              </p>
            </div>

            {/* Value 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-volley-red rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Sustainability
              </h3>
              <p className="text-gray-300">
                We're committed to ethical production practices and reducing our
                environmental impact with every collection.
              </p>
            </div>

            {/* Value 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-volley-red rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Community</h3>
              <p className="text-gray-300">
                Our customers are at the heart of everything we do. We build
                lasting relationships, not just transactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-volley-red mb-2">
              5+
            </div>
            <p className="text-gray-600 font-bold">Years of Excellence</p>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-volley-red mb-2">
              50K+
            </div>
            <p className="text-gray-600 font-bold">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-volley-red mb-2">
              100+
            </div>
            <p className="text-gray-600 font-bold">Premium Products</p>
          </div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-black text-volley-red mb-2">
              25+
            </div>
            <p className="text-gray-600 font-bold">Countries Worldwide</p>
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-100 md:h-125 rounded-3xl overflow-hidden order-2 md:order-1">
              <Image
                src="https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=800&auto=format&fit=crop&q=80"
                alt="Denim Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-black text-volley-dark mb-6">
                Crafted with Precision
              </h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Each pair of Volley jeans goes through a rigorous quality
                  control process. From selecting premium cotton denim to
                  reinforced stitching and perfect fits, we ensure every detail
                  is perfect.
                </p>
                <p>
                  Our design team works tirelessly to balance classic aesthetics
                  with modern trends, creating pieces that are both timeless and
                  contemporary.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-volley-red flex items-center justify-center shrink-0 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-volley-dark mb-1">
                      Premium Materials
                    </h4>
                    <p className="text-gray-600">
                      100% cotton denim sourced from trusted suppliers
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-volley-red flex items-center justify-center shrink-0 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-volley-dark mb-1">
                      Expert Craftsmanship
                    </h4>
                    <p className="text-gray-600">
                      Hand-finished details and reinforced construction
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-volley-red flex items-center justify-center shrink-0 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-volley-dark mb-1">
                      Perfect Fit
                    </h4>
                    <p className="text-gray-600">
                      Designed for comfort and style in every size
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-6xl mx-auto px-6 md:px-12 py-20">
        <div className="bg-volley-red rounded-3xl p-12 md:p-16 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
            Ready to Experience Volley?
          </h2>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Discover our collection of premium denim and find your perfect fit
            today.
          </p>
          <Link href="/catalogue">
            <button className="bg-white text-volley-red px-10 py-4 rounded-full font-bold text-lg hover:bg-volley-white transition-colors shadow-lg">
              Shop Now
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
