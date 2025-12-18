import React from "react";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, MessageCircle, ArrowRight, Heart, Send } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", color: "hover:text-blue-500" },
    { icon: <Instagram size={20} />, href: "#", color: "hover:text-pink-500" },
    { icon: <Twitter size={20} />, href: "#", color: "hover:text-sky-400" },
    { icon: <MessageCircle size={20} />, href: "#", color: "hover:text-green-500" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Shop All", path: "/products" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "My Account", path: "/admin-login" },
  ];

  const supportLinks = [
    { name: "FAQs", path: "#" },
    { name: "Shipping Policy", path: "#" },
    { name: "Returns & Refunds", path: "#" },
    { name: "Terms & Conditions", path: "#" },
    { name: "Privacy Policy", path: "#" },
  ];

  return (
    <footer className="bg-[#020617] text-gray-300 font-body relative overflow-hidden pt-20 border-t border-slate-800">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-orange-500 to-red-600"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-custom mx-auto px-6 pb-12 grid gap-12 md:grid-cols-2 lg:grid-cols-4 relative z-10">

        {/* Brand Column */}
        <div className="space-y-6">
          <Link to="/" className="inline-block">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent font-heading">
              NewCrackers
            </h2>
          </Link>
          <p className="text-slate-400 leading-relaxed">
            Experience the magic of premium fireworks. We deliver joy, safety, and spectacular celebrations directly to your doorstep with our curated collection of crackers.
          </p>

          <div className="flex gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                className={`w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:bg-slate-700 ${social.color}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6 relative inline-block">
            Quick Links
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-orange-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3">
            {quickLinks.map((link, i) => (
              <li key={i}>
                <Link to={link.path} className="flex items-center gap-2 hover:text-orange-400 transition-colors group">
                  <ArrowRight size={14} className="text-slate-600 group-hover:text-orange-500 transition-colors" />
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6 relative inline-block">
            Support
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-blue-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3">
            {supportLinks.map((link, i) => (
              <li key={i}>
                <a href={link.path} className="flex items-center gap-2 hover:text-blue-400 transition-colors group">
                  <ArrowRight size={14} className="text-slate-600 group-hover:text-blue-500 transition-colors" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter & Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-6 relative inline-block">
            Get in Touch
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-red-500 rounded-full"></span>
          </h3>

          <div className="space-y-4 mb-8">
            <p className="flex items-start gap-3 text-slate-400 hover:text-white transition-colors">
              <MapPin size={20} className="text-orange-500 shrink-0 mt-1" />
              <span>123 Firework Street, Sivakasi,<br />Tamil Nadu, India - 626123</span>
            </p>
            <p className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
              <Phone size={20} className="text-orange-500 shrink-0" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
              <Mail size={20} className="text-orange-500 shrink-0" />
              <span>support@newcrackers.com</span>
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 uppercase tracking-wider">Subscribe to Newsletter</h4>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-orange-500 transition-colors"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-red-600 p-2 rounded-lg text-white hover:shadow-lg hover:shadow-orange-500/30 transition-all active:scale-95"
              >
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-[#00040f]">
        <div className="container-custom mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p className="flex items-center gap-1">
            © {currentYear} New Crackers. Made with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> in India.
          </p>
          <div className="flex gap-4">
            {/* Payment Icons Placeholder */}
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="w-px h-4 bg-slate-700"></span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
            <span className="w-px h-4 bg-slate-700"></span>
            <span className="hover:text-white cursor-pointer transition-colors">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
