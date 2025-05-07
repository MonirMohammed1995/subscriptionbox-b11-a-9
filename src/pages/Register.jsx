import React from "react";
import { FaFacebookF, FaGoogle } from "react-icons/fa";

const Register = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-white to-gray-100">
      {/* Left: Registration Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Create Your Account</h2>

        <div className="flex gap-4 mb-6">
          <button className="flex items-center justify-center gap-2 w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition">
            <FaGoogle />
            Sign up with Google
          </button>
          <button className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            <FaFacebookF />
            Facebook
          </button>
        </div>

        <div className="relative text-center mb-6">
          <span className="absolute left-0 top-1/2 w-full border-t border-gray-300 transform -translate-y-1/2" />
          <span className="relative bg-white px-4 text-gray-500 text-sm">Or register with email</span>
        </div>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-3 rounded hover:bg-blue-600 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Already have an account? <a href="/login" className="text-blue-500 hover:underline">Login</a>
        </p>
      </div>

      {/* Right: Image */}
      <div className="hidden md:block md:w-1/2 h-full">
        <img
          src="https://i.postimg.cc/RFYMYHz6/Whats-App-Image-2025-05-07-at-23-49-42-2e9212d9.jpg"
          alt="Registration Visual"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Register;
