"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getAllProducts, urlFor } from "@/sanity/lib/fetch";

export default function CataloguePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const {
    data: products = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getAllProducts,
  });

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-volley-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-40">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-black text-volley-dark mb-4">
            Catalogue Products
          </h1>
          <p className="text-gray-600 text-lg">
            Explore our exclusive collection of premium denim and streetwear
            essentials.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 flex justify-end">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-black rounded-full px-6 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-volley-red shadow-sm"
            />
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-volley-red transition-colors">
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl">Loading products...</p>
          </div>
        ) : isError ? (
          <div className="text-center py-20">
            <p className="text-red-500 text-xl">Error loading products</p>
            <p className="text-gray-500 mt-2">{error?.message}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className="relative rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group h-82">
                  {/* Product Image */}
                  <Image
                    src={urlFor(product.image).width(500).height(600).url()}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  {/* Overlay Content */}
                  <div className="absolute inset-0 flex flex-col justify-between p-4  bg-linear-to-t from-black/75 to-transparent to-30%">
                    {/* Top Section */}
                    <div className="flex justify-between items-center">
                      {/* Product Title */}
                      <h3 className="text-white text-lg font-bold drop-shadow-lg">
                        {product.name}
                      </h3>

                      {/* Favorite Button */}
                      <button className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round">
                          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                        </svg>
                      </button>
                    </div>

                    {/* Bottom Section */}
                    <div className="flex justify-between items-center">
                      {/* Price */}
                      <span className="text-white text-2xl font-black drop-shadow-lg">
                        ${product.price}
                      </span>

                      {/* Buy Now Button */}
                      <Link href={`/catalogue/${product.slug.current}`}>
                        <button className="bg-volley-red text-white px-4 py-2 rounded-full font-bold text-sm hover:bg-red-600 transition-colors shadow-lg">
                          Buy Now
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-gray-500 text-xl">
                  {searchQuery
                    ? `No products found for "${searchQuery}"`
                    : "No products available"}
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
