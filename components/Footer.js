// components/Footer.js
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-100/80 border-t border-gray-200/60 py-8 mt-20">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-gray-600 font-medium">
          © {new Date().getFullYear()} Sweet Delights Bakery
        </div>
        <div className="flex gap-6 text-sm">
          <Link
            href="/about"
            className="text-gray-500 hover:text-[var(--accent)] transition-colors duration-300"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-gray-500 hover:text-[var(--accent)] transition-colors duration-300"
          >
            Contact
          </Link>
          <Link
            href="/menu"
            className="text-gray-500 hover:text-[var(--accent)] transition-colors duration-300"
          >
            Menu
          </Link>
        </div>
      </div>
    </footer>
  );
}
