// components/ProductCard.js
"use client";
import Image from "next/image";
import { useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ item }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(0);

  const inc = () => setQty((q) => q + 1);
  const dec = () => setQty((q) => Math.max(0, q - 1));
  const add = () => {
    if (qty === 0) return;
    addToCart(item, qty);
    toast.success(`${qty} × ${item.name} added to cart`);
    setQty(0);
  };

  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      <div className="w-full aspect-square relative overflow-hidden rounded-md mb-3">
        <Image src={item.image} alt={item.name} fill style={{ objectFit: "cover" }} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{item.name}</h3>
        <p className="text-gray-500">{item.price}</p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button onClick={dec} className="bg-pink-100 px-2 py-1 rounded">−</button>
          <span className="font-medium">{qty}</span>
          <button onClick={inc} className="bg-pink-100 px-2 py-1 rounded">+</button>
        </div>

        <button
          disabled={qty === 0}
          onClick={add}
          className={`px-4 py-2 rounded text-white ${qty === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-pink-600 hover:bg-pink-700"}`}
        >
          {qty === 0 ? "Select" : "Add"}
        </button>
      </div>
    </div>
  );
}
