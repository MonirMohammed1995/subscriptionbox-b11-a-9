import React from "react";
import logo from "../assets/logo.png";
import { NavLink } from "react-router";
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-base-200 text-gray-800 p-10">
      <aside>
        <NavLink to="/">
          <a className="btn flex gap-0 border-none">
            <img className="w-12 mx-auto" src={logo} alt="" />
            <span className="text-2xl font-semibold text-cyan-400">
              Subscription
            </span>
            <span className="text-2xl text-blue-600">Tech</span>
          </a>
        </NavLink>
        <p className="font-semibold">
          Subscription Industries Ltd.
          <br />
          Providing reliable tech since 2024
        </p>
        <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
      </aside>
      <nav>
        <div className="flex gap-4 text-2xl">
          <a href="www.facebook.com" target="_blank">
            <FaFacebook className="text-blue-700"></FaFacebook>
          </a>
          <a href="www.youtube.com" target="_blank">
            <FaYoutube className="text-red-500"></FaYoutube>
          </a>
          <a href="www.instagram.com" target="_blank">
            <FaInstagram className=""></FaInstagram>
          </a>
          <a href="www.linkedin.com" target="_blank">
            <FaLinkedin className="text-blue-500"></FaLinkedin>
          </a>
        </div>
      </nav>
    </footer>
  );
};

export default Footer;
