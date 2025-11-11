// pages/cart.js
"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, clearCart, subtotal } = useCart();
  const items = Object.values(cart);
  const taxRate = 0.05;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  if (items.length === 0)
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Your cart is empty</h2>
        <Link href="/menu" className="bg-pink-600 px-4 py-2 rounded text-white">Browse Menu</Link>
      </div>
    );

  return (
    <div className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold text-pink-700 mb-6">Cart</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {items.map((it) => (
            <div key={it.name} className="flex items-center bg-white rounded p-3 shadow">
              <div className="w-20 h-20 relative rounded overflow-hidden mr-4">
                <Image src={it.image} alt={it.name} fill style={{ objectFit: "cover" }} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold">{it.name}</h3>
                  <div className="text-gray-600">{it.price}</div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => updateQuantity(it.name, it.quantity - 1)} className="px-2 py-1 bg-pink-100 rounded">−</button>
                  <span className="font-medium">{it.quantity}</span>
                  <button onClick={() => updateQuantity(it.name, it.quantity + 1)} className="px-2 py-1 bg-pink-100 rounded">+</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-white p-4 rounded shadow">
          <div className="mb-4">
            <div className="flex justify-between"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
            <div className="flex justify-between"><span>Tax</span><strong>${tax.toFixed(2)}</strong></div>
            <div className="flex justify-between mt-3 text-lg"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          </div>

          <Link href="/checkout" className="block bg-pink-600 text-white text-center py-2 rounded">Proceed to Checkout</Link>
          <button onClick={clearCart} className="w-full mt-3 text-sm text-gray-600">Clear Cart</button>
        </aside>
      </div>
    </div>
  );
}
