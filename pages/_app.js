// pages/_app.js
import "@/styles/globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "react-hot-toast";

export default function App({ Component, pageProps }) {
  return (
    <CartProvider>
      <Navbar />
      <main className="min-h-[calc(100vh-160px)]">
        <Component {...pageProps} />
      </main>
     
      <Toaster position="top-right" />
    </CartProvider>
  );
}
