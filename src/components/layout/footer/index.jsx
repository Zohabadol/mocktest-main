import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaInstagramSquare,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
const Footer = () => {
  return (
    <footer className="bg-white text-white  ">
      <hr className="border border-primary"/>
      <div className="container-custom md:py-12 py-10 flex flex-col md:flex-row justify-between items-center">
        {/* Left Side - Links & Copyright */}
        <div className="md:text-lg text-gray-800 text-center md:text-left">
          <nav className="mb-2 md:mb-0 space-x-4">
            <Link href="/#about" className="hover:text-gray-300">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-gray-300">
              Contact
            </Link>
            
            <Link href="/policies" className="hover:text-gray-300">
              Policies
            </Link>
          </nav>
          <p className="mt-1">
            © Copyright 2025 | All Rights Reserved | Powered by{" "}
            <Link
              href="https://zanvisionlabs.com/"
              className="text-blue-400 hover:underline"
            >
              Zan Visions Labs
            </Link>
          </p>
        </div>

        {/* Right Side - Social Media Icons */}
        <div className="flex space-x-3 mt-4 md:mt-0">
          {[
            { href: "https://www.facebook.com/profile.php?id=61573729898661", icon: <FaFacebookF />, bg: "bg-blue-700" },
            { href: "#", icon: <FaInstagramSquare />, bg: "bg-pink-500" },
            { href: "#", icon: <FaYoutube />, bg: "bg-red-600" },

            { href: "mailto:support@zanvisonlabs.com", icon: <MdEmail />, bg: "bg-blue-400" },
          ].map(({ href, icon, bg }, index) => (
            <a
              key={index}
              href={href}
              className={`w-10 h-10 flex items-center justify-center rounded-full ${bg}`}
            >
              <i className="text-white text-lg">{icon}</i>
            </a>
          ))}
          <a
            href={`https://wa.me/01771104908`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500"
          >
            <i className="text-white text-lg">
              <FaWhatsapp />
            </i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
