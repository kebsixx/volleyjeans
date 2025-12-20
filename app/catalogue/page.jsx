import Image from "next/image";
import Navbar from "../components/Navbar";

const products = [
  {
    id: 1,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 2,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 3,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 4,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1560243563-062bfc001d68?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 5,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 6,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1604176354204-9268737828fa?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 7,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1578693082747-50c396cacd81?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 8,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 9,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1651694558313-fdfc4ee862ba?w=500&auto=format&fit=crop&q=60"
  },
  {
    id: 10,
    name: "Baggy Jeans",
    price: 20,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&auto=format&fit=crop&q=60"
  }
];

export default function CataloguePage() {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-5xl md:text-6xl font-black text-[#2D2D3A] mb-4">
            Catalogue Products
          </h1>
          <p className="text-gray-600 text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-12 flex justify-end">
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search"
              className="w-full bg-white rounded-full px-6 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[#FF2E51] shadow-sm"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#FF2E51] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
              {/* Product Image */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Favorite Button */}
                <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                  </svg>
                </button>
                
                {/* Product Title Overlay */}
                <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full font-bold">
                  {product.name}
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4 flex items-center justify-between">
                <span className="text-2xl font-black text-[#2D2D3A]">
                  ${product.price}
                </span>
                <button className="bg-[#FF2E51] text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-red-600 transition-colors">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#FF2E51] text-white py-4 px-6 md:px-12 flex justify-between items-center text-sm font-bold mt-20">
        <span>Volley</span>
        <span>@copyright 2025</span>
      </footer>
    </div>
  );
}
