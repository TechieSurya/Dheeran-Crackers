import React, { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number";
    }
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: "", phone: "", email: "", message: "" });
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-[#0F0F2D] via-[#1A1A3D] to-[#0F0F2D] text-white px-6 overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(30deg, #D4AF37 12%, transparent 12.5%, transparent 87%, #D4AF37 87.5%, #D4AF37), linear-gradient(150deg, #D4AF37 12%, transparent 12.5%, transparent 87%, #D4AF37 87.5%, #D4AF37)',
          backgroundSize: '80px 140px',
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full mb-4">
            <span className="text-[#D4AF37] text-sm font-semibold tracking-wider">SEND MESSAGE</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Let's Start a
            </span>
            <span className="block mt-2 bg-gradient-to-r from-[#D4AF37] to-[#FF6B35] bg-clip-text text-transparent">
              Conversation
            </span>
          </h2>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Fill out the form below and we'll get back to you within 24 hours
          </p>
        </div>

        {/* Form Container - Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side - Image / Info */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80"
                alt="Contact us"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A3D] via-[#1A1A3D]/60 to-transparent"></div>

              {/* Overlay Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-10">
                <h3 className="text-3xl font-bold mb-4">Why Choose Us?</h3>
                <div className="space-y-4">
                  {[
                    { icon: "⚡", text: "Quick Response Time" },
                    { icon: "🎯", text: "Expert Guidance" },
                    { icon: "💯", text: "100% Customer Satisfaction" },
                    { icon: "🔒", text: "Secure & Confidential" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-xl">
                        {item.icon}
                      </div>
                      <span className="text-lg font-medium">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="relative">
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Full Name *"
                  className={`w-full p-4 bg-white/10 backdrop-blur-sm border-2 ${errors.name ? 'border-red-500' : 'border-white/20'} rounded-2xl text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none transition-all duration-300`}
                />
                {errors.name && <p className="text-red-400 text-sm mt-1 ml-2">{errors.name}</p>}
              </div>

              {/* Phone Field */}
              <div className="relative">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number *"
                  className={`w-full p-4 bg-white/10 backdrop-blur-sm border-2 ${errors.phone ? 'border-red-500' : 'border-white/20'} rounded-2xl text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none transition-all duration-300`}
                />
                {errors.phone && <p className="text-red-400 text-sm mt-1 ml-2">{errors.phone}</p>}
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address (Optional)"
                  className={`w-full p-4 bg-white/10 backdrop-blur-sm border-2 ${errors.email ? 'border-red-500' : 'border-white/20'} rounded-2xl text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none transition-all duration-300`}
                />
                {errors.email && <p className="text-red-400 text-sm mt-1 ml-2">{errors.email}</p>}
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message *"
                  rows="5"
                  className={`w-full p-4 bg-white/10 backdrop-blur-sm border-2 ${errors.message ? 'border-red-500' : 'border-white/20'} rounded-2xl text-white placeholder-gray-400 focus:border-[#D4AF37] focus:outline-none transition-all duration-300 resize-none`}
                ></textarea>
                {errors.message && <p className="text-red-400 text-sm mt-1 ml-2">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-8 bg-gradient-to-r from-[#D4AF37]
                 to-[#FFD700] text-[#1A1A3D] font-bold text-lg rounded-2xl 
                 hover:scale-105 hover:shadow-2xl transition-all duration-300 flex 
                 items-center justify-center gap-3 cursor-pointer"
              >
                <span>Send Message</span>
                
              </button>
            </form>

            {/* Success Message */}
            {submitted && (
              <div className="absolute inset-0 bg-[#1A1A3D]/95 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center gap-6 animate-fadeIn">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
                  <span className="text-5xl">✅</span>
                </div>
                <h3 className="text-3xl font-bold text-white">Message Sent!</h3>
                <p className="text-xl text-gray-300 text-center max-w-md">
                  Thank you for reaching out. We'll get back to you soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
