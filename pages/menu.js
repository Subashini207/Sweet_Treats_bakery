// pages/menu.js
import ProductCard from "@/components/ProductCardComponent";

const ITEMS = [
  { name: "Chocolate Cake", price: "$20", image: "/images/chocolate-cake.jpg", description: "Rich chocolate" },
  { name: "Croissant", price: "$3", image: "/images/croissant.jpg", description: "Flaky & buttery" },
  { name: "Cupcake", price: "$5", image: "/images/cupcake.jpg", description: "Soft & sweet" },
  // add more items...
];

export default function Menu() {
  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">Menu</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {ITEMS.map((it) => (
          <ProductCard key={it.name} item={it} />
        ))}
      </div>
    </div>
  );
}
