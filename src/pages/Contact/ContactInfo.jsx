import React from 'react'
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";


const ContactInfo = () => {
  const info = [
    {
      icon: <Phone />,
      title: "Phone",
      value: "+91 9876543210",
      subtext: "Mon-Sun, 9 AM - 9 PM",
      link: "tel:+919876543210",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Mail />,
      title: "Email",
      value: "support@yourbrand.com",
      subtext: "We'll reply within 24 hours",
      link: "mailto:support@yourbrand.com",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <MapPin />,
      title: "Location",
      value: "Sivakasi, Tamil Nadu",
      subtext: "India - 626123",
      link: "https://maps.google.com",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Clock />,
      title: "Business Hours",
      value: "9:00 AM - 9:00 PM",
      subtext: "All days of the week",
      link: null,
      gradient: "from-green-500 to-emerald-500"
    },
  ];

  const socialLinks = [
    { name: "Facebook", icon: <FaFacebook />, link: "https://facebook.com", color: "hover:bg-blue-600" },
    { name: "Instagram", icon: <FaInstagram />, link: "https://instagram.com", color: "hover:bg-pink-600" },
    { name: "Twitter", icon: <FaTwitter />, link: "https://twitter.com", color: "hover:bg-sky-500" },
    { name: "WhatsApp", icon: <FaWhatsapp />, link: "https://wa.me/919876543210", color: "hover:bg-green-600" },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-white via-gray-50 to-white text-[#1A1A3D] px-6 overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full mb-4">
            <span className="text-[#D4AF37] text-sm font-semibold tracking-wider">CONTACT DETAILS</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            Ways to <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF6B35] bg-clip-text text-transparent">Reach Us</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your preferred method of communication
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {info.map((item, i) => (
            <a
              key={i}
              href={item.link || "#"}
              className={`group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-transparent overflow-hidden ${item.link ? 'cursor-pointer' : 'cursor-default'}`}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

              <div className="relative z-10">
                {/* Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center mb-6 text-[#D4AF37] group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <div className="text-3xl">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h4 className="font-bold text-xl mb-2 text-[#1A1A3D] group-hover:text-white transition-colors">
                  {item.title}
                </h4>

                {/* Value */}
                <p className="font-semibold text-gray-700 group-hover:text-white/95 transition-colors mb-1">
                  {item.value}
                </p>

                {/* Subtext */}
                <p className="text-sm text-gray-500 group-hover:text-white/80 transition-colors">
                  {item.subtext}
                </p>
              </div>

              {/* Corner Decoration */}
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-[#D4AF37]/10 rounded-tl-full group-hover:scale-150 transition-transform duration-500"></div>
            </a>
          ))}
        </div>

        {/* Social Media Section */}
        <div className="relative bg-gradient-to-r from-[#1A1A3D] via-[#2A2A4D] to-[#1A1A3D] rounded-3xl p-10 md:p-12 text-white shadow-2xl overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-[#D4AF37]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-[#FF6B35]/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="text-center mb-8">
              <h3 className="text-3xl md:text-4xl font-bold mb-3">
                Follow Us on <span className="text-[#D4AF37]">Social Media</span>
              </h3>
              <p className="text-gray-300">Stay connected and get the latest updates</p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl ${social.color} hover:border-transparent transition-all duration-300 transform hover:scale-105`}
                >
                  <span className="text-3xl">{social.icon}</span>
                  <span className="font-semibold text-lg">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
