import React, { useState } from "react";
import Swal from "sweetalert2"; // ✅ Import SweetAlert2
import { signup } from "./AuthService";
import { setToken } from "../../utils/auth";

const RegisterForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await signup(formData);

      // ✅ SweetAlert for success
      await Swal.fire({
        title: "Registration Successful ✅",
        text: response.data.msg || "You have registered successfully!",
        icon: "success",
        confirmButtonColor: "#2563eb", // Tailwind's blue-600
      });

      if (response.data.token) {
        setToken(response.data.token);
      }

      onSuccess(); // close modal
    } catch (error) {
      // ✅ SweetAlert for error
      Swal.fire({
        title: "Error ❌",
        text: error.response?.data?.msg || "Something went wrong. Please try again.",
        icon: "error",
        confirmButtonColor: "#2563eb",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 w-full max-w-md mx-auto p-6 sm:p-8 bg-white rounded-2xl shadow-lg"
    >
      <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
        Register
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="First Name"
          value={formData.name}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          required
        />
        <input
          type="text"
          name="lastname"
          placeholder="Last Name"
          value={formData.lastname}
          onChange={handleChange}
          className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          required
        />
      </div>

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
        required
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
        className="border border-gray-300 p-3 rounded-lg w-full focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
        required
      />

      <button
        type="submit"
        className="bg-blue-700 text-white py-3 rounded-lg font-semibold hover:bg-blue-800 transition w-full"
      >
        Register
      </button>

      <p className="text-sm text-gray-500 text-center mt-2">
        Already have an account?{" "}
        <span className="text-blue-700 font-semibold cursor-pointer">
          Login
        </span>
      </p>
    </form>
  );
};

export default RegisterForm;
