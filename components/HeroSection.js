// components/Hero.js
import Link from "next/link";

export default function Hero() {
  return (
   <section className="relative bg-[url('/images/bakery-hero.jpg')] bg-cover bg-center py-32 md:py-40">
  {/* Overlay for 50% opacity */}
  <div className="absolute inset-0 bg-black/50"></div>

  {/* Content */}
  <div className="container mx-auto px-6 text-center relative z-10">
    <h1 className="text-5xl md:text-7xl font-bold text-white font-serif drop-shadow-md">
      Artisanal Baking, Delivered.
    </h1>
    <p className="mt-4 text-lg md:text-xl text-gray-100 drop-shadow-sm max-w-2xl mx-auto">
      Experience the taste of handcrafted cakes, pastries, and breads made with passion and the finest ingredients.
    </p>

    <div className="mt-8 flex justify-center gap-4">
      <Link
        href="/menu"
        className="bg-[var(--accent)] text-white px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent-dark)] transition-all duration-300 shadow-lg transform hover:scale-105"
      >
        Explore The Menu
      </Link>
      <Link
        href="/contact"
        className="border-2 border-[var(--accent)] text-[var(--accent)] bg-white/60 backdrop-blur-sm px-8 py-3 rounded-md font-semibold hover:bg-[var(--accent)] hover:text-white transition-all duration-300 shadow-lg transform hover:scale-105"
      >
        Custom Orders
      </Link>
    </div>
  </div>
</section>

  );
}
