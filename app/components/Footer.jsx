import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-volley-dark text-white pt-20 pb-10 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand Info */}
          <div className="flex flex-col gap-4">
            <h3 className="text-4xl font-black tracking-tighter text-volley-red">
              Volley
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Details That Move With You. <br />
              Menciptakan kenyamanan dalam setiap langkah dengan desain yang tak
              lekang oleh waktu.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  href="/catalogue"
                  className="hover:text-volley-red transition-colors">
                  Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-volley-red transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/size-guide"
                  className="hover:text-volley-red transition-colors">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-volley-red transition-colors">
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
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-volley-red transition-colors">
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
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-volley-red transition-colors">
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
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-volley-red transition-colors">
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
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-volley-red transition-colors text-white"
              />
              <button className="bg-volley-red hover:bg-red-600 text-white font-bold py-3 rounded-lg text-sm transition-colors">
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
  );
}
