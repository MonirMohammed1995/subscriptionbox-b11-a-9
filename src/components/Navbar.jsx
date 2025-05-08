import React, { useContext } from "react";
import logo from "../assets/logo.png";
import userIcon from "../assets/user.png";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import { AuthContext } from "../provider/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);

  const handleLogout = () => {
    console.log("User trying to log out");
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
      <NavLink to="/">
        <li>Home</li>
      </NavLink>
      <NavLink to="/auth/profile">
        <li>Profile</li>
      </NavLink>
      <Link to="services" smooth={true} duration={500}>
        <li>Services</li>
      </Link>
      <Link to="packages" smooth={true} duration={500}>
        <li>Packages</li>
      </Link>
      <NavLink to="/contacts">
        <li>Contact</li>
      </NavLink>
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="font-semibold text-base menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow cursor-pointer"
          >
            {links}
          </ul>
        </div>
        <NavLink
          to="/"
          className="btn btn-ghost text-2xl flex justify-center items-center"
        >
          <img className="w-10" src={logo} alt="Logo" />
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
        {/* Avatar with Hover Info */}
        <div className="relative group">
          <div className="avatar ring-offset-base-100 w-10 rounded-full ring-2 ring-offset-2">
            <img
              src={user?.photoURL || userIcon}
              alt="User"
              className="rounded-full"
            />
          </div>

          {/* Hover info card */}
          {user && (
            <div className="absolute top-12 left-0 z-20 hidden group-hover:flex flex-col bg-white shadow-lg border border-gray-200 rounded p-4 w-72 text-sm text-gray-800 space-y-1">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">
                User Info
              </h3>
              <p>
                <strong>Name:</strong> {user.displayName || "N/A"}
              </p>
              <p>
                <strong>Email:</strong> {user.email || "N/A"}
              </p>
              <p>
                <strong>Phone:</strong> {user.phoneNumber || "N/A"}
              </p>
              <p>
                <strong>Email Verified:</strong>{" "}
                {user.emailVerified ? "Yes" : "No"}
              </p>
              <p className="break-all">
                <strong>UID:</strong> {user.uid}
              </p>
              <NavLink
                to="/auth/profile"
                className="text-blue-500 hover:underline mt-2"
              >
                View Full Profile →
              </NavLink>
            </div>
          )}
        </div>

        {/* Login/Logout Buttons */}
        <div className="flex gap-3">
          {user ? (
            <button onClick={handleLogout} className="btn btn-error">
              Logout
            </button>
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
    </div>
  );
};

export default Navbar;
