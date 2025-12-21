"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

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
            className={`transition-colors ${
              pathname === "/"
                ? "text-volley-dark font-extrabold"
                : "text-gray-600 hover:text-[#2D2D3A] font-light"
            }`}>
            Home
          </Link>
          <Link
            href="/catalogue"
            className={`transition-colors ${
              pathname.startsWith("/catalogue")
                ? "text-volley-dark font-extrabold"
                : "text-gray-600 hover:text-[#2D2D3A] font-light"
            }`}>
            Catalogue
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              pathname === "/about"
                ? "text-volley-dark font-extrabold"
                : "text-gray-600 hover:text-[#2D2D3A] font-light"
            }`}>
            About Us
          </Link>
        </div>
      </div>
    </nav>
  );
}
