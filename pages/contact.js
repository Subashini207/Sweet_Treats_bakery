import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert(`Thank you, ${form.name}! We'll get back to you soon.`);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert('Something went wrong. Please try again later.');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl text-pink-700 font-bold mb-4">Contact Us</h1>
      <form
        onSubmit={handleSubmit}
        className="max-w-lg mx-auto flex flex-col gap-4"
      >
        <input
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          className="border p-3 rounded-md"
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Your Email"
          onChange={handleChange}
          className="border p-3 rounded-md"
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          onChange={handleChange}
          className="border p-3 rounded-md"
          rows="4"
          required
        />
        <button className="bg-pink-600 text-white py-2 rounded-md hover:bg-pink-700">
          Send Message
        </button>
      </form>
    </div>
  );
}
