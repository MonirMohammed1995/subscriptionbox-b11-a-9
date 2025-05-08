import React, { use, useState } from "react";
import { FaFacebookF, FaGoogle } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../provider/AuthProvider";
import { Helmet } from "react-helmet";

const Register = () => {

  const {createUser, setUser, updateUser}=use(AuthContext)

  const [error, setError] = useState("");

  const navigate=useNavigate();


  const handleRegister = (e) => {
    e.preventDefault();
    // console.log(e.target)
    setError("");

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    // Password validation
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);

    if (password.length < 6) {
      return setError("Password must be at least 6 characters long.");
    }
    if (!hasUpper || !hasLower) {
      return setError("Password must include both uppercase and lowercase letters.");
    }

    // TODO: Use Firebase Auth createUserWithEmailAndPassword here
    // Example:
    // createUserWithEmailAndPassword(auth, email, password)
    //   .then(result => {
    //     updateProfile(result.user, { displayName: name, photoURL });
    //     navigate('/');
    //   })
    //   .catch(err => setError(err.message));

    // console.log({ name, email, photo, password });
    createUser(email,password)
    .then(result=>{
      const user=result.user;
      // console.log(user);
      updateUser({displayName:name,photoURL:photo}).then(()=>{
        setUser({...user, displayName:name,photoURL:photo});
        navigate("/");
      })
      .catch((error)=>{
        console.log(error);
        setUser(user);
      })
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorCode,errorMessage);
      // ..
    });
     // Simulate registration
  };

  const handleGoogleLogin = () => {
    // TODO: Use Firebase Google Auth Provider
    // console.log("Google Login Triggered");
  };

  return (
    <>
    <Helmet>
      <title>Registration</title>
    </Helmet>
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center bg-gradient-to-br from-white to-gray-100">
      {/* Left: Registration Form */}
      <div className="w-full md:w-1/2 p-8 md:p-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Create Your Account</h2>

        <div className="flex gap-4 mb-6">
          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center gap-2 w-full bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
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

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="text"
            name="photo"
            placeholder="Photo URL"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {error && <p className="text-red-600 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-500 text-white font-semibold py-3 rounded hover:bg-blue-600 transition"
          >
            Register
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Already have an account?{" "}
          <Link to='/auth/login' className="text-blue-500 hover:underline"> 
            Login
          </Link>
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
    </>
  );
};

export default Register;
