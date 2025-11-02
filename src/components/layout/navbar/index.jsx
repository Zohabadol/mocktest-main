"use client";
import { useAuth } from "@/components/context/AuthContext";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const pathName = usePathname();
  const { token } = useAuth();

  const navList = [
    { name: "কুইজ গ্যালারি", href: "/exam" },
    { name: "যোগাযোগ", href: "/contact" },
    { name: "আমাদের সম্পর্কে", href: "/about" },
    token ? { name: "ড্যাশবোর্ড", href: "/dashboard" } : { name: "লগইন", href: "/auth/log-in" },
  ];

  const isActive = (href) => {
    if (href === "/dashboard") {
      return pathName.startsWith("/dashboard");
    }
    return pathName === href;
  };

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleNavigation = () => {
    setIsDrawerOpen(false); // Close drawer on mobile
  };

  return (
    <div className="w-full fixed top-0 z-50 bg-white h-20 shadow-md">
      <nav className="flex container-custom mx-auto justify-between items-center font-openSans">
        <Link href="/" className="flex items-center flex-col relative">
          <Image width={3354} height={830} className="h-[70px] w-[124px] ml-4" src="/images/logo.png" alt="Logo" />
          <span className="-mt-2 text-[8px]">
            সঠিক প্রস্তুতি, <span className="text-[#927ACA]">নির্ভুল পরিক্ষা</span>
          </span>
        </Link>

        {/* Mobile Menu Button */}
        <button onClick={toggleDrawer} className="lg:hidden absolute right-4 text-xl">
          <FaBars />
        </button>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navList.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={handleNavigation}
              className={`font-sans text-base ${isActive(item.href) ? "text-primary bg-slate-100 rounded-lg px-2 py-1  " : "hover:bg-slate-100 rounded-lg px-2 py-1"}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <div
        className={`fixed inset-0 z-50 flex lg:hidden transition-opacity duration-700 ease-in-out ${
          isDrawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="fixed inset-0" onClick={toggleDrawer}></div>
        <div
          className={`absolute top-0 right-0 bg-white w-64 h-full shadow-lg flex flex-col p-4 font-poppins transform transition-transform duration-700 ease-in-out ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button onClick={toggleDrawer} className="self-end mb-4 mt-2">
            <FaTimes size={24} />
          </button>
          {navList.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              onClick={handleNavigation}
              className={`text-lg py-2 ${isActive(item.href) ? "font-bold text-primary" : "text-black hover:text-primary"}`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
