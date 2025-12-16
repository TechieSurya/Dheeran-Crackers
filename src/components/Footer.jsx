import React from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0B1C2C] text-gray-300 font-family">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-4">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">✨ Crackers Store</h2>
          <p className="mt-3 text-sm text-gray-400">
            Premium quality fireworks at best price. Safe, trusted and delivered to your doorstep.
          </p>
          
          <div className="flex gap-4 mt-5">
            <Facebook className="hover:text-white cursor-pointer" />
            <Instagram className="hover:text-white cursor-pointer" />
            <Twitter className="hover:text-white cursor-pointer" />
            <MessageCircle className="hover:text-white cursor-pointer" />
          </div>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Shop All</a></li>
            <li><a href="#" className="hover:text-white">Best Deals</a></li>
            <li><a href="#" className="hover:text-white">Gift Boxes</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Support</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white">Track Order</a></li>
            <li><a href="#" className="hover:text-white">Shipping</a></li>
            <li><a href="#" className="hover:text-white">Returns & Refund</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact</h3>
          
          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-2"><Phone size={18}/> +91 98765 43210</p>
            <p className="flex items-center gap-2"><Mail size={18}/> support@crackers.com</p>
            <p className="flex items-center gap-2"><MapPin size={18}/> Sivakasi, Tamil Nadu</p>
          </div>

          <button className="mt-5 w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg text-sm font-semibold flex items-center justify-center gap-2">
            <MessageCircle size={20}/> Order on WhatsApp
          </button>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center text-sm flex-wrap gap-3">
          <p>© 2024 Crackers Store — All Rights Reserved.</p>
          <p className="flex items-center gap-2">💳 UPI • Google Pay • Net Banking</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
