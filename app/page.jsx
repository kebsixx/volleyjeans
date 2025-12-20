import Image from "next/image";
import Link from "next/link";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-volley-white text-black font-sans">
      {/* Navigation / Logo */}
      <nav className="absolute py-6 px-50">
        <h1 className="text-3xl font-black text-volley-red tracking-tighter">
          Volley
        </h1>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
        <h2 className="absolute top-1/3 z-0 text-5xl text-center leading-[0.85] md:text-7xl lg:text-9xl font-black text-volley-dark mx-auto font-archivo select-none">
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

        <h2 className="absolute top-1/3 z-20 text-5xl text-center leading-[0.85] md:text-7xl lg:text-9xl font-black text-transparent [-webkit-text-stroke:1px_#2C2E3E] md:[-webkit-text-stroke:2px_#2C2E3E] mx-auto font-archivo pointer-events-none select-none">
          Details That Move <br /> With You
        </h2>

        <Link
          href="/catalogue"
          className="absolute bottom-40 z-30 group pointer-events-auto transition-transform duration-300 hover:-translate-y-1">
          <button className="relative bg-volley-red text-white px-8 py-3 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-red-600 transition-colors shadow-lg">
            view catalogue
          </button>
        </Link>
      </section>

      {/* Hook Bar / Marquee */}
      <div className="w-full bg-volley-red py-3 overflow-hidden whitespace-nowrap flex">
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
            <h2 className="text-5xl md:text-8xl font-black text-volley-dark tracking-tighter">
              Catalogue
            </h2>
            <div className="bg-volley-dark text-white rounded-full p-2 transition-transform duration-300 group-hover:translate-x-3">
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
      <section className="py-50 px-6 md:px-12 max-w-7xl mx-auto bg-volley-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col">
            <h2 className="text-5xl font-black text-volley-red mb-6">
              Contact Us
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              Volley Jeans is here to help you with any questions or concerns.
              Feel free to reach out to us anytime.
            </p>
          </div>

          <div className="bg-transparent">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-bold text-volley-dark">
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
                  <label htmlFor="name" className="font-bold text-volley-dark">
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
                <label htmlFor="message" className="font-bold text-volley-dark">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={6}
                  placeholder="Your Message ..."
                  className="w-full bg-gray-100 rounded-3xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-volley-red resize-none"></textarea>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
