import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white/50 backdrop-blur-sm py-4 px-6 md:px-12 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <h1 className="text-3xl font-black text-volley-red tracking-tighter">
            Volley
          </h1>
        </Link>

        <div className="flex items-center gap-8 font-sans">
          <Link
            href="/"
            className="text-gray-600 hover:text-[#2D2D3A] font-light transition-colors">
            Home
          </Link>
          <Link href="/catalogue" className="text-volley-dark font-extrabold">
            Catalogue
          </Link>
          <Link
            href="/about"
            className="text-gray-600 hover:text-[#2D2D3A] font-light transition-colors">
            About Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
