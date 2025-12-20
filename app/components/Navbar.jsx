import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white/30 border-b border-gray-200 backdrop-blur-sm py-6 px-6 md:px-12 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="text-3xl font-black text-[#FF2E51] tracking-tighter">
            Volley
          </h1>
        </Link>

        <div className="flex items-center gap-8 font-sans">
          <Link
            href="/"
            className="text-gray-600 hover:text-[#2D2D3A] font-light transition-colors">
            Home
          </Link>
          <Link href="/catalogue" className="text-[#2D2D3A] font-extrabold">
            Catalogue
          </Link>
          <Link
            href="#"
            className="text-gray-600 hover:text-[#2D2D3A] font-light transition-colors">
            About Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
