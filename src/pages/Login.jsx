import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF } from 'react-icons/fa';
import { Link } from 'react-router';
import { Helmet } from 'react-helmet';

const Login = () => {
  return (
    <>
    <Helmet>
    <title>Login</title>
    </Helmet>
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-100">
      {/* Left: Image */}
      <div className="hidden md:block">
        <img
          src="https://i.postimg.cc/527VXJQf/Whats-App-Image-2025-05-07-at-21-24-54-1f5dc107.jpg"
          alt="Login Visual"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right: Login Form */}
      <div className="flex items-center justify-center p-10 bg-white shadow-lg">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Welcome Back</h2>

          {/* Google & Facebook Buttons */}
          <div className="flex flex-col gap-4 mb-6">
            <button className="flex items-center justify-center w-full border border-gray-300 rounded-lg py-2 hover:bg-gray-50 transition">
              <FcGoogle className="text-xl mr-2" />
              Sign in with Google
            </button>
            <button className="flex items-center justify-center w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition">
              <FaFacebookF className="text-xl mr-2" />
              Sign in with Facebook
            </button>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative text-center">
              <span className="bg-white px-4 text-gray-500">or</span>
            </div>
          </div>

          {/* Email/Password Form */}
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                type="email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-1">Password</label>
              <input
                type="password"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex justify-between text-sm text-gray-600">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Remember me
              </label>
              <a href="#" className="text-blue-500 hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition duration-300"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-sm text-center text-gray-600">
            Don’t have an account?{" "}
            <Link to='/auth/register'><a href="#" className="text-neutral hover:underline font-medium">
              Register
            </a></Link>
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default Login;
