import React, { useState, useRef, useContext } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebookF, FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { AuthContext } from '../provider/AuthProvider';

const Login = () => {
  const { signIn, signInWithGoogle } = useContext(AuthContext); // ✅ Include Google login
  const location = useLocation();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef();

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((result) => {
        const user = result.user;
        console.log("Login success:", user);
        navigate(location.state ? location.state : "/");
      })
      .catch((error) => {
        alert(`${error.code}: ${error.message}`);
      });
  };

  const handleGoogleLogin = () => {
    signInWithGoogle()
      .then((result) => {
        console.log("Google login success:", result.user);
        navigate(location.state ? location.state : "/");
      })
      .catch((error) => {
        alert(`Google Login Failed: ${error.message}`);
      });
  };

  return (
    <>
      <Helmet>
        <title>Login</title>
      </Helmet>
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-100">
        {/* Left Image */}
        <div className="hidden md:block">
          <img
            src="https://i.postimg.cc/527VXJQf/Whats-App-Image-2025-05-07-at-21-24-54-1f5dc107.jpg"
            alt="Login Visual"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Login Form */}
        <div className="flex items-center justify-center p-10 bg-white shadow-lg">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">Welcome Back</h2>

            {/* Google & Facebook Buttons */}
            <div className="flex flex-col gap-4 mb-6">
              <button
                onClick={handleGoogleLogin}
                className="flex items-center justify-center w-full border border-gray-300 rounded-lg py-2 hover:bg-gray-50 transition"
              >
                <FcGoogle className="text-xl mr-2" />
                Sign in with Google
              </button>

              <button
                className="flex items-center justify-center w-full bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
              >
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
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-gray-700 font-medium mb-1">Email</label>
                <input
                  name="email"
                  type="email"
                  ref={emailRef}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="you@example.com"
                  required
                />
              </div>

              {/* Password Field */}
              <div className="relative">
                <label className="block text-gray-700 font-medium mb-1">Password</label>
                <input
                  name="password"
                  type={showPassword ? "text" : "password"}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
                  placeholder="••••••••"
                  required
                />
                <span
                  className="absolute top-9 right-3 text-gray-500 cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <label className="flex items-center">
                  <input type="checkbox" className="mr-2" />
                  Remember me
                </label>
                <Link
                  to="/forgotPassword"
                  state={{ email: emailRef.current?.value || '' }}
                  className="text-blue-500 hover:underline"
                >
                  Forgot password?
                </Link>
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
              <Link to="/auth/register" className="text-neutral hover:underline font-medium">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
