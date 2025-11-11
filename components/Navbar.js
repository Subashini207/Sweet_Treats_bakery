// components/Navbar.js
import Link from "next/link";
import { ShoppingCartIcon } from "@heroicons/react/24/outline";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { totalItems } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <nav className="bg-[var(--background)]/80 backdrop-blur-lg sticky top-0 z-50 border-b border-gray-200/60">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-3xl font-serif text-gray-800"
        >
          Sweet Delights
        </Link>

        <div className="flex items-center gap-8">
          <Link
            href="/menu"
            className="text-gray-700 hover:text-[var(--accent)] transition-colors duration-300 font-medium"
          >
            Menu
          </Link>
          <Link
            href="/about"
            className="text-gray-700 hover:text-[var(--accent)] transition-colors duration-300 font-medium hidden sm:inline"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-700 hover:text-[var(--accent)] transition-colors duration-300 font-medium hidden sm:inline"
          >
            Contact
          </Link>

          <Link href="/cart" className="relative">
            <ShoppingCartIcon className="w-7 h-7 text-gray-700 hover:text-[var(--accent)] transition-colors duration-300" />
            {isClient && totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-[var(--accent)] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
