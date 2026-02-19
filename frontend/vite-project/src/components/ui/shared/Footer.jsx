import React from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Logo / Brand */}
        <div>
          <h1 className="text-2xl font-bold">
            Job <span className="text-[#6A38C2]">Hunt</span> 2026
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Find your dream job with us.
          </p>
        </div>

        {/* Social Media Icons */}
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-[#6A38C2] hover:scale-110 transition duration-300">
            <Facebook />
          </a>
          <a href="#" className="hover:text-[#6A38C2] hover:scale-110 transition duration-300">
            <Instagram />
          </a>
          <a href="#" className="hover:text-[#6A38C2] hover:scale-110 transition duration-300">
            <Twitter />
          </a>
          <a href="#" className="hover:text-[#6A38C2] hover:scale-110 transition duration-300">
            <Linkedin />
          </a>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-400">
        © 2026 Job Hunt. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
