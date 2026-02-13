"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-yellow-600 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <Image
            src="/images/fish-deco-logo.png"
            alt="Aquarium Logo"
            width={120}
            height={50}
            priority
          />
        </Link>

        {/* Links */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link
            href="/services-maintenance"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            Services & Maintenance
          </Link>

          <Link
            href="/about"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            About
          </Link>

          <Link
            href="/our-aquariums"
            className="text-sm font-medium text-gray-700 hover:text-black transition"
          >
            Our Aquariums
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
