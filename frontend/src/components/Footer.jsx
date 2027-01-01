
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 px-5 py-10 mt-auto">

      <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-6">

        {/* Brand */}
        <div>
          <h3 className="text-orange-500 text-2xl font-bold mb-2">
            GoShop
          </h3>
          <p className="text-zinc-400 text-sm">
            Your One-Stop Shopping Destination.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-5 text-sm">
          <Link to="/about" className="text-zinc-400 hover:text-orange-500">
            About Us
          </Link>

          <Link to="/return" className="text-zinc-400 hover:text-orange-500">
            Return Policy
          </Link>

          <Link to="/disclaimer" className="text-zinc-400 hover:text-orange-500">
            Disclaimer
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-zinc-400 text-sm">
          &copy; {new Date().getFullYear()} GoShop. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
