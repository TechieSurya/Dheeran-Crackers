import React from 'react'

const ContactMap = () => {
  return (
    <section className="relative bg-white py-16 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full mb-4">
            <span className="text-[#D4AF37] text-sm font-semibold tracking-wider">FIND US</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#1A1A3D]">
            Visit Our <span className="bg-gradient-to-r from-[#D4AF37] to-[#FF6B35] bg-clip-text text-transparent">Location</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Come visit us in Sivakasi, Tamil Nadu - The Fireworks Capital of India
          </p>
        </div>

        {/* Map Container */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-100">
          <iframe
            title="Google Map Location"
            className="w-full h-[450px] md:h-[550px]"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125341.81791992693!2d77.72289!3d9.449074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06cf1c8d88c83b%3A0x3e52f1a6c15a6a9a!2sSivakasi%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          {/* Overlay Badge */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-[#1A1A3D] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-3">
            <span className="text-2xl">📍</span>
            <span className="font-bold">Sivakasi, Tamil Nadu</span>
          </div>
        </div>

        {/* Quick Directions Info */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            { icon: "🚗", title: "By Car", desc: "Free parking available on premises" },
            { icon: "🚆", title: "By Train", desc: "5 km from Sivakasi Railway Station" },
            { icon: "✈️", title: "By Air", desc: "90 km from Madurai Airport" },
          ].map((item, idx) => (
            <div key={idx} className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200">
              <div className="text-4xl mb-3">{item.icon}</div>
              <h4 className="font-bold text-lg text-[#1A1A3D] mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContactMap;
