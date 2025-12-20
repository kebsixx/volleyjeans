"use client";

import { useState, use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const products = [
  {
    id: 1,
    name: "Waisted Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1708093576021-546d6e16bb37?w=500&auto=format&fit=crop&q=60",
    description:
      "Premium quality waisted jeans with comfortable fit and modern design. Perfect for everyday wear.",
  },
  {
    id: 2,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&auto=format&fit=crop&q=60",
    description:
      "Stylish baggy jeans with relaxed fit. Made from high-quality denim for maximum comfort.",
  },
  {
    id: 3,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&auto=format&fit=crop&q=60",
    description:
      "Classic baggy style with premium fabric and excellent durability.",
  },
  {
    id: 4,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1533108676735-30c9bb43fda3?w=500&auto=format&fit=crop&q=60",
    description:
      "Comfortable baggy jeans perfect for casual and streetwear style.",
  },
  {
    id: 5,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop&q=60",
    description: "Modern baggy jeans with vintage-inspired design.",
  },
  {
    id: 6,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1725387072845-7431bbc453bc?w=500&auto=format&fit=crop&q=60",
    description:
      "Premium denim baggy jeans with superior quality construction.",
  },
  {
    id: 7,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1578693082747-50c396cacd81?w=500&auto=format&fit=crop&q=60",
    description: "Versatile baggy jeans suitable for various occasions.",
  },
  {
    id: 8,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500&auto=format&fit=crop&q=60",
    description: "Trendy baggy jeans with contemporary styling.",
  },
  {
    id: 9,
    name: "Short Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1651694558313-fdfc4ee862ba?w=500&auto=format&fit=crop&q=60",
    description: "Comfortable short jeans perfect for summer and warm weather.",
  },
  {
    id: 10,
    name: "Baggy Jeans",
    price: 20,
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&auto=format&fit=crop&q=60",
    description: "Classic baggy jeans with timeless appeal.",
  },
];

const sizes = ["S", "M", "L", "XL", "XXL"];

export default function ProductDetailPage({ params }) {
  const router = useRouter();
  const { id } = use(params);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="min-h-screen bg-volley-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-black text-volley-dark mb-4">
            Product Not Found
          </h1>
          <Link href="/catalogue" className="text-volley-red hover:underline">
            Back to Catalogue
          </Link>
        </div>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }
    // Here you can add payment logic or redirect to payment page
    alert(
      `Processing order for ${product.name} - Size: ${selectedSize} - Quantity: ${quantity}`
    );
    // router.push('/checkout'); // Uncomment when you create checkout page
  };

  return (
    <div className="min-h-screen bg-volley-white">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Back Button */}
        <Link
          href="/catalogue"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-volley-red mb-8 transition-colors">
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
          Back to Catalogue
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="sticky top-30 h-125 md:h-150 rounded-3xl overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-black text-volley-dark mb-4">
              {product.name}
            </h1>
            <p className="text-gray-600 text-lg mb-6">{product.description}</p>

            <div className="text-4xl font-black text-volley-red mb-8">
              ${product.price}
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#2D2D3A] mb-4">
                Select Size
              </h3>
              <div className="flex gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-full font-bold transition-all ${
                      selectedSize === size
                        ? "bg-volley-red text-white shadow-lg"
                        : "bg-white text-gray-600 hover:bg-gray-100"
                    }`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-[#2D2D3A] mb-4">
                Quantity
              </h3>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-full bg-white text-gray-600 hover:bg-gray-100 font-bold text-xl">
                  -
                </button>
                <span className="text-2xl font-bold text-volley-dark w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-full bg-white text-gray-600 hover:bg-gray-100 font-bold text-xl">
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleCheckout}
                className="flex-1 bg-volley-red text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-600 transition-colors shadow-lg">
                Proceed to Checkout
              </button>
              <button className="flex-1 bg-white text-volley-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors border-2 border-volley-dark">
                Add to Cart
              </button>
            </div>

            {/* Product Details */}
            <div className="mt-8 space-y-4">
              {/* Material & Care */}
              <div className="p-6 bg-white rounded-3xl">
                <h3 className="text-xl font-bold text-[#2D2D3A] mb-4 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                  Material & Care
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E51] mt-1">•</span>
                    <span>100% Premium Cotton Denim</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E51] mt-1">•</span>
                    <span>Machine wash cold, tumble dry low</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#FF2E51] mt-1">•</span>
                    <span>Do not bleach or iron on print</span>
                  </li>
                </ul>
              </div>

              {/* Features */}
              <div className="p-6 bg-white rounded-3xl">
                <h3 className="text-xl font-bold text-[#2D2D3A] mb-4 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  Features
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Comfortable fit</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Durable construction</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Classic 5-pocket design</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Reinforced stitching</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Button fly closure</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-volley-red">✓</span>
                    <span>Belt loop waistband</span>
                  </li>
                </ul>
              </div>

              {/* Shipping & Returns */}
              <div className="p-6 bg-white rounded-3xl">
                <h3 className="text-xl font-bold text-volley-dark mb-4 flex items-center gap-2">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round">
                    <rect width="16" height="13" x="6" y="4" rx="2" />
                    <path d="m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7" />
                    <path d="M2 8v11c0 1.1.9 2 2 2h14" />
                  </svg>
                  Shipping & Returns
                </h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="text-volley-red mt-1">•</span>
                    <span>Free shipping on orders over $50</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-volley-red mt-1">•</span>
                    <span>Standard delivery: 5-7 business days</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-volley-red mt-1">•</span>
                    <span>30-day return policy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-volley-red mt-1">•</span>
                    <span>Free returns and exchanges</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
