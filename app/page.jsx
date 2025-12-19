import Image from "next/image";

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

        <div className="absolute bottom-40 z-30 group pointer-events-auto">
          <button className="relative bg-[#FF2E51] text-white px-8 py-3 rounded-full font-bold uppercase text-sm tracking-wider hover:bg-red-600 transition-colors shadow-lg">
            view catalogue
          </button>
        </div>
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
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Item 1 - Tall */}
          <div className="relative rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8amVhbnN8ZW58MHx8MHx8fDA%3D"
              alt="Jeans Detail"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Item 2 - Wide */}
          <div className="relative rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8amVhbnN8ZW58MHx8MHx8fDA%3D"
              alt="Jeans Texture"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Item 3 - Wide */}
          <div className="relative h-75ol-span-2 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1000&auto=format&fit=crop"
              alt="Jeans Lifestyle"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-5xl md:text-6xl font-black text-[#2D2D3A] tracking-tighter">
              Catalogue
            </h2>
            <div className="bg-[#2D2D3A] text-white rounded-full p-2">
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
          </div>

          {/* Item 4 - Square-ish */}
          <div className="relative h-75 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGplYW5zfGVufDB8fDB8fHww"
              alt="Jeans Pocket"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
          {/* Item 5 - Tall/Big */}
          <div className="relative h-100 md:h-150 md:col-span-1 md:-mt-32 rounded-3xl overflow-hidden group">
            <Image
              src="https://images.unsplash.com/photo-1560243563-062bfc001d68?q=80&w=1000&auto=format&fit=crop"
              alt="Jeans Model"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto bg-[#F9F9F9]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl font-black text-[#FF2E51] mb-6">
              Contact US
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
      <footer className="bg-[#FF2E51] text-white py-4 px-6 md:px-12 flex justify-between items-center text-sm font-bold">
        <span>Volley</span>
        <span>@copyright 2025</span>
      </footer>
    </div>
  );
}
