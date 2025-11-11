"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({ customerName: "", email: "" });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const itemsArray = Object.values(cart);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, items: itemsArray, totalAmount: subtotal }),
    });

    if (res.ok) {
      if (paymentMethod === "cod") {
        setSuccess(true);
        clearCart();
      } else setShowPaymentModal(true);
    } else alert("Order failed. Try again.");
    setLoading(false);
  };

  const handlePayment = (successPay) => {
    setShowPaymentModal(false);
    if (successPay) {
      setSuccess(true);
      clearCart();
    } else alert("Payment failed!");
  };

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold text-pink-700 mb-6">Checkout</h1>

      {success ? (
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full">
          <p className="text-green-700 font-semibold text-lg mb-3">
            🎉 Order placed successfully!
          </p>
          <p className="text-gray-600">We’ve received your order details.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white shadow-lg p-8 rounded-xl w-full max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-2 mb-4 rounded focus:ring-2 focus:ring-pink-400 outline-none"
            value={form.customerName}
            onChange={(e) => setForm({ ...form, customerName: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border p-2 mb-4 rounded focus:ring-2 focus:ring-pink-400 outline-none"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <div className="text-gray-700 mb-4 flex justify-between">
            <span>Items:</span>
            <span className="font-semibold">{Object.values(cart).length} item(s)</span>
          </div>
          <div className="text-gray-700 mb-4 flex justify-between">
            <span>Total:</span>
            <span className="font-bold text-pink-700">₹{subtotal}</span>
          </div>

          <label className="block font-medium mb-2">Payment Method:</label>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border p-2 mb-4 rounded focus:ring-2 focus:ring-pink-400 outline-none"
          >
            <option value="cod">Cash on Delivery</option>
            <option value="upi">UPI</option>
            <option value="card">Credit/Debit Card</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className={`bg-pink-600 text-white px-6 py-2 rounded-lg w-full transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-pink-700"
            }`}
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center w-80">
            <h2 className="text-xl font-semibold mb-4 text-pink-700">Complete Payment</h2>
            <p className="text-gray-600 mb-6">Proceed with your {paymentMethod.toUpperCase()} payment?</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => handlePayment(true)} className="bg-green-600 text-white px-4 py-2 rounded">
                Pay Now
              </button>
              <button onClick={() => handlePayment(false)} className="bg-gray-400 text-white px-4 py-2 rounded">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
