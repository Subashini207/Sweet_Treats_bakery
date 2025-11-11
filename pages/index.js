// pages/index.js
import Link from "next/link";
import Hero from "@/components/HeroSection";
import Footer from "@/components/Footer";

const features = [
  {
    img: "/images/fresh-ingredients.jpg",
    title: "Fresh Ingredients",
    desc: "We use only the freshest and finest ingredients to craft our delicious treats every day.",
  },
  {
    img: "/images/daily-baking.jpg",
    title: "Daily Baking",
    desc: "Our goodies are baked fresh every morning to ensure quality and taste in every bite.",
  },
  {
    img: "/images/custom-orders.jpg",
    title: "Custom Orders",
    desc: "From birthdays to weddings, we take custom orders to make your celebrations sweeter.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      <section className="container mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-serif text-[var(--accent)] mb-16">
          Our Promise to You
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
          {features.map((card) => (
            <div
              key={card.title}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group border border-gray-200/80"
            >
              <img
                src={card.img}
                alt={card.title}
                className="rounded-md mb-6 w-full h-48 object-cover"
              />
              <h3 className="text-2xl font-serif text-gray-800 mb-3 group-hover:text-[var(--accent)] transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-100/80 py-16 text-center">
        <div className="container mx-auto px-6">
          <h3 className="text-2xl font-serif text-gray-700 mb-2">
            Admin Dashboard
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto">
            Authorized personnel can log in here to manage orders, products, and site content.
          </p>
          <Link href="/admin-login">
            <span className="text-[var(--accent)] hover:text-[var(--accent-dark)] transition duration-300 font-medium text-lg">
              Login &rarr;
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
