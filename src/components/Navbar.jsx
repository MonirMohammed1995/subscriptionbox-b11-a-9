import React, { useState, use } from "react";
import logo from "../assets/logo.png";
import userIcon from "../assets/user.png";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    logOut()
      .then(() => {
        alert("You Logged out Successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const links = (
    <>
      <NavLink to="/"><li>Home</li></NavLink>
      <NavLink to="/auth/profile"><li>Profile</li></NavLink>
      <Link to="services" smooth={true} duration={500}><li>Services</li></Link>
      <Link to="packages" smooth={true} duration={500}><li>Packages</li></Link>
      <NavLink to="/contacts"><li>Contact</li></NavLink>
    </>
  );

  return (
    <>
      {/* Navbar */}
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none"
                   viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                      d="M4 6h16M4 12h8m-8 6h16"/>
              </svg>
            </div>
            <ul tabIndex={0}
                className="font-semibold text-base menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow cursor-pointer">
              {links}
            </ul>
          </div>
          <NavLink to="/" className="btn btn-ghost text-2xl flex justify-center items-center">
            <img className="w-10" src={logo} alt="Logo"/>
            <div className="flex gap-0">
              <span className="text-cyan-400">Subscription</span>
              <span className="text-blue-500">Tech</span>
            </div>
          </NavLink>
        </div>

        <div className="navbar-center hidden lg:flex">
          <ul className="text-base font-semibold text-cyan-500 menu menu-horizontal px-1 gap-4 cursor-pointer">
            {links}
          </ul>
        </div>

        <div className="navbar-end flex gap-3">
          {/* Avatar triggers modal */}
          <div className="avatar w-10 rounded-full ring-2 ring-offset-2 ring-base-100 cursor-pointer"
               onClick={() => setIsModalOpen(true)}>
            <img src={user ? user.photoURL : userIcon} alt="User"/>
          </div>

          {/* Login/Logout Buttons */}
          {user ? (
            <button onClick={handleLogout} className="btn btn-error">Logout</button>
          ) : (
            <NavLink to="/auth/login">
              <button className="btn bg-cyan-500 text-white">Login</button>
            </NavLink>
          )}
          <NavLink to="/auth/register">
            <button className="btn btn-neutral">Registration</button>
          </NavLink>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-500 hover:text-red-500 text-xl"
              onClick={() => setIsModalOpen(false)}
            >
              &times;
            </button>
            <div className="text-center">
              <img
                src={user?.photoURL || userIcon}
                alt="User"
                className="w-20 h-20 rounded-full mx-auto mb-4"
              />
              <h2 className="text-xl font-bold text-blue-600">{user?.displayName || "N/A"}</h2>
              <p className="text-gray-600">{user?.email || "No Email"}</p>
              {user?.phoneNumber && <p className="text-gray-600">{user.phoneNumber}</p>}
              <NavLink
                to="/auth/profile"
                className="mt-4 inline-block text-blue-500 hover:underline font-medium"
                onClick={() => setIsModalOpen(false)}
              >
                Go to Profile Page
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;