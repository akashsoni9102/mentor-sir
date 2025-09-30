import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2

const API_URL = import.meta.env.VITE_API_URL;

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const mainColor = "#9929EA"; // Brand color

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API_URL}/api/send-message`, formData);

      // ✅ SweetAlert for success
      await Swal.fire({
        title: "Message Sent ✅",
        text: res.data.msg || "Your message has been sent successfully!",
        icon: "success",
        confirmButtonColor: mainColor,
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      // ✅ SweetAlert for error
      Swal.fire({
        title: "Error ❌",
        text: err.response?.data?.msg || "Failed to send message. Try again later.",
        icon: "error",
        confirmButtonColor: mainColor,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-purple-50 to-white p-4">
      <div className="bg-white shadow-2xl rounded-3xl p-6 sm:p-10 w-full max-w-lg">
        <h2 className="text-3xl sm:text-4xl font-bold text-[#9929EA] mb-8 text-center">
          Contact UPSC Expert
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-[#9929EA] transition"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border border-gray-300 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-[#9929EA] transition"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="border border-gray-300 rounded-2xl p-3 focus:outline-none focus:ring-2 focus:ring-[#9929EA] resize-none transition"
          />

          <button
            type="submit"
            disabled={loading}
            className={`bg-[#9929EA] text-white py-3 rounded-2xl font-semibold hover:bg-[#B454FF] transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

        <p className="mt-6 text-center text-gray-600 text-sm sm:text-base">
          We'll respond to your queries as soon as possible. 📩
        </p>
      </div>
    </section>
  );
};

export default ContactUs;
