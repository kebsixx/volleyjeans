import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F9F9F9] text-black font-sans">
      {/* Navigation / Logo */}
      <nav className="absolute py-6 px-50">
        <h1 className="text-3xl font-black text-[#FF2E51] tracking-tighter">
          Volley
        </h1>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <h2 className="absolute top-1/3 z-0 text-5xl text-center leading-[0.85] md:text-7xl lg:text-9xl font-black text-[#2D2D3A] mx-auto font-archivo select-none">
          Details That Move <br /> With You
        </h2>

        <div className="absolute z-10 w-full h-screen flex items-center justify-center pointer-events-none">
          <div className="w-75 h-100 md:w-full md:h-200 -mt-10 md:-mt-20">
            <Image
              src="/img/hero-image.png"
              alt="Volley Jeans Hero"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
        </div>

        <h2 className="absolute top-1/3 z-20 text-5xl text-center leading-[0.85] md:text-7xl lg:text-9xl font-black text-transparent [-webkit-text-stroke:1px_#2D2D3A] md:[-webkit-text-stroke:2px_#2D2D3A] mx-auto font-archivo pointer-events-none select-none">
          Details That Move <br /> With You
        </h2>

        <Link href="/catalogue" className="absolute bottom-40 z-30 group pointer-events-auto transition-transform duration-300 hover:-translate-y-1">
          <button className="relative bg-[#FF2E51] text-white px-8 py-3 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-red-600 transition-colors shadow-lg">
            view catalogue
          </button>
        </Link>
      </section>

      {/* Hook Bar / Marquee */}
      <div className="w-full bg-[#FF2E51] py-3 overflow-hidden whitespace-nowrap flex">
        <div className="flex items-center gap-8 text-white font-bold text-xs md:text-sm tracking-widest animate-marquee pr-8">
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
        </div>
        <div
          className="flex items-center gap-8 text-white font-bold text-xs md:text-sm tracking-widest animate-marquee pr-8"
          aria-hidden="true">
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
          <span>• Ekslusif Online</span>
          <span>• Detail Teliti</span>
          <span>• Kemewahan Terjangkau</span>
        </div>
      </div>

      {/* Catalogue Section */}
      <section className="py-20 px-6 md:px-12 mt-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-8 grid-rows-7 gap-4">
          {/* Item 1 - Tall */}
          <div className="relative col-span-2 row-span-4 row-end-5 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1578693082747-50c396cacd81?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fGplYW5zfGVufDB8fDB8fHww"
              alt="Jeans Detail"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <Link
            href="/catalogue"
            className="flex col-span-4 col-start-3 row-start-4 col-end-7 row-end-5 justify-center items-center group gap-4">
            <h2 className="text-5xl md:text-8xl font-black text-[#2D2D3A] tracking-tighter">
              Catalogue
            </h2>
            <div className="bg-[#2D2D3A] text-white rounded-full p-2 transition-transform duration-300 group-hover:translate-x-3">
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </Link>

          {/* Item 2 - Wide */}
          <div className="relative col-span-3 row-span-3 col-start-3 row-start-1 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8amVhbnN8ZW58MHx8MHx8fDA%3D"
              alt="Jeans Texture"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Item 3 - Wide */}
          <div className="relative col-span-3 row-span-2 col-start-6 row-start-1 row-end-4 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1651694558313-fdfc4ee862ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTM5fHxqZWFuc3xlbnwwfHwwfHx8MA%3D%3D"
              alt="Jeans Lifestyle"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Item 4 - Square-ish */}
          <div className="relative col-span-2 row-span-4 col-start-7 row-start-4 row-end-8 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8amVhbnN8ZW58MHx8MHx8fDA%3D"
              alt="Jeans Pocket"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          {/* Item 5 - Tall/Big */}
          <div className="relative col-span-3 row-span-3 col-start-4 row-start-5 row-end-8 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1580644228275-2b826dbec5bf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTB8fGplYW5zfGVufDB8fDB8fHww"
              alt="Jeans Model"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="relative col-span-3 row-span-3 col-start-1 row-start-5 row-end-8 overflow-hidden rounded-3xl group">
            <Image
              src="https://images.unsplash.com/photo-1666899462970-40dfe2ef3a70?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTI3fHxqZWFuc3xlbnwwfHwwfHx8MA%3D%3D"
              alt="Jeans Model"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-50 px-6 md:px-12 max-w-7xl mx-auto bg-[#F9F9F9]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl font-black text-[#FF2E51] mb-6">
              Contact Us
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="bg-transparent">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-bold text-[#2D2D3A]">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Your Email ..."
                    className="w-full bg-gray-100 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[#FF2E51]"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-bold text-[#2D2D3A]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Your Name ..."
                    className="w-full bg-gray-100 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-[#FF2E51]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-bold text-[#2D2D3A]">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Your Message ..."
                  className="w-full bg-gray-100 rounded-3xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#FF2E51] resize-none"></textarea>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2D2D3A] text-white pt-20 pb-10 px-6 md:px-12 mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Column 1: Brand Info */}
            <div className="flex flex-col gap-4">
              <h3 className="text-4xl font-black tracking-tighter text-[#FF2E51]">
                Volley
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Details That Move With You. <br />
                Menciptakan kenyamanan dalam setiap langkah dengan desain yang
                tak lekang oleh waktu.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-bold text-lg mb-6">Explore</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>
                  <Link
                    href="/catalogue"
                    className="hover:text-[#FF2E51] transition-colors">
                    Catalogue
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[#FF2E51] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/size-guide"
                    className="hover:text-[#FF2E51] transition-colors">
                    Size Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/faq"
                    className="hover:text-[#FF2E51] transition-colors">
                    FAQ & Shipping
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Socials & Contact */}
            <div>
              <h4 className="font-bold text-lg mb-6">Connect</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li className="flex items-center gap-2">
                  <span>hello@volley.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>+62 812 3456 7890</span>
                </li>
                <li className="flex gap-4 mt-4">
                  {/* Instagram Icon */}
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF2E51] transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                  {/* Twitter Icon */}
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF2E51] transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-12.7 14.5-.9-.6-1.7-.9-2.2-1.2-.6-.4-1.6-1.5-1.6-1.5s.4-2.5 1.5-3.3c.7-.5 1.7-.7 1.7-.7s-1.4-3-1.6-4.5c0 0 2.2 1.4 3.7 1.6 0 0-3-5.8 1-9.2 0 0 4.2 6.5 9.7 7 0 0-.2-3 2.5-5 0 0 2.5 0 3.5 1.5Z" />
                    </svg>
                  </a>
                  {/* LinkedIn Icon */}
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#FF2E51] transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h4 className="font-bold text-lg mb-6">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">
                Dapatkan update eksklusif dan promo menarik.
              </p>
              <form className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#FF2E51] transition-colors text-white"
                />
                <button className="bg-[#FF2E51] hover:bg-red-600 text-white font-bold py-3 rounded-lg text-sm transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-medium">
            <span>&copy; 2025 Volley Inc. All rights reserved.</span>
            <div className="flex gap-6 mt-4 md:mt-0">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
