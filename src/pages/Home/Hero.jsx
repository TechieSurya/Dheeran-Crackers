import React, { useState, useEffect } from 'react';
import image4 from '../../assets/image4.jpg';
import image2 from '../../assets/image2.jpg';
import image3 from '../../assets/image3.jpg';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const slides = [
        {
            id: 1,
            bgImage: image4,
            title: '🎆 Light Up Your Celebrations',
            subtitle: 'Premium Quality Crackers for Memorable Moments',
            gradient: 'from-purple-900/80 via-pink-900/60 to-orange-900/80'
        },
        {
            id: 2,
            bgImage: image2,
            title: '✨ New Arrivals 2026',
            subtitle: 'Explore Our Latest Festive Collection',
            gradient: 'from-blue-900/80 via-purple-900/60 to-pink-900/80'
        },
        {
            id: 3,
            bgImage: image3,
            title: '🎉 Festival Special Offers',
            subtitle: 'Celebrate with Exclusive Deals & Combos',
            gradient: 'from-orange-900/80 via-red-900/60 to-pink-900/80'
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            if (!isHovered) {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }
        }, 5000);

        return () => clearInterval(timer);
    }, [isHovered]);

    return (
        <div
            className="relative w-full h-[95vh] overflow-hidden bg-gradient-to-br from-slate-900 to-black"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Animated Background Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 4}s`
                        }}
                    />
                ))}
            </div>

            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute w-full h-full flex items-center justify-center 
                    transition-all duration-1000 bg-cover bg-center ${index === currentSlide ? 'opacity-100 z-20 scale-100' : 'opacity-0 z-0 scale-105'
                        }`}
                    style={{
                        backgroundImage: `url(${slide.bgImage})`
                    }}
                >
                    {/* Gradient Overlay with Animation */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} animate-gradient-shift`} />

                    {/* Content */}
                    <div className={`relative text-center text-white max-w-[900px] px-6 z-30 transition-all duration-700 ${index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                        }`}>
                        <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold mb-6 
                        bg-gradient-to-r from-white via-yellow-200 to-orange-300 bg-clip-text text-transparent
                        drop-shadow-2xl leading-tight animate-slide-up">
                            {slide.title}
                        </h1>
                        <p className="text-[clamp(1.1rem,2.5vw,1.5rem)] mb-10 font-light tracking-wide
                        drop-shadow-lg animate-slide-up-delay">
                            {slide.subtitle}
                        </p>

                        <div className="flex gap-5 justify-center flex-wrap animate-fade-in-delay">
                            <button className="group relative px-10 py-4 bg-gradient-to-r from-orange-500 to-red-600
                            text-white font-bold text-lg rounded-full overflow-hidden
                            shadow-2xl hover:shadow-orange-500/50 transition-all duration-300
                            hover:scale-105 active:scale-95 cursor-pointer">
                                <span className="relative z-10">Shop Now</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-500 
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </button>
                            <button className="group relative px-10 py-4 border-2 border-white/80 text-white 
                            font-bold text-lg rounded-full backdrop-blur-sm bg-white/10
                            hover:bg-white hover:text-gray-900 transition-all duration-300
                            hover:scale-105 active:scale-95 cursor-pointer shadow-xl">
                                Explore More
                            </button>
                        </div>
                    </div>

                    {/* Decorative Floating Elements 
                    <div className="absolute top-20 right-20 text-6xl animate-bounce-slow opacity-70">🎆</div>
                    <div className="absolute bottom-32 left-20 text-5xl animate-bounce-slow opacity-60"
                        style={{ animationDelay: '1s' }}>✨</div>*/}
                </div>
            ))}

            {/* Modern Navigation Buttons */}
            <button
                onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                className="absolute top-1/2 left-8 -translate-y-1/2 w-14 h-14 
                rounded-full bg-white/20 backdrop-blur-md text-white text-2xl
                hover:bg-white/30 hover:scale-110 transition-all duration-300 z-50
                border border-white/30 shadow-xl cursor-pointer flex items-center justify-center
                group"
            >
                <span className="group-hover:-translate-x-1 transition-transform duration-300">‹</span>
            </button>

            <button
                onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                className="absolute top-1/2 right-8 -translate-y-1/2 w-14 h-14 
                rounded-full bg-white/20 backdrop-blur-md text-white text-2xl
                hover:bg-white/30 hover:scale-110 transition-all duration-300 z-50
                border border-white/30 shadow-xl cursor-pointer flex items-center justify-center
                group"
            >
                <span className="group-hover:translate-x-1 transition-transform duration-300">›</span>
            </button>

            {/* Enhanced Dot Indicators */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-50 
            bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentSlide(index)}
                        className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${index === currentSlide
                                ? 'w-10 bg-gradient-to-r from-orange-400 to-red-500 shadow-lg shadow-orange-500/50'
                                : 'w-3 bg-white/50 hover:bg-white/80'
                            }`}
                    />
                ))}
            </div>

            {/* Scroll Down Indicator 
            <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 animate-bounce">
                <div className="text-white text-sm font-light tracking-widest flex flex-col items-center gap-2">
                    <span>SCROLL DOWN</span>
                    <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <div className="w-1 h-2 bg-white rounded-full animate-scroll-down" />
                    </div>
                </div>
            </div>*/}

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
                    50% { opacity: 1; }
                    100% { transform: translateY(-100vh) translateX(20px); }
                }
                @keyframes gradient-shift {
                    0%, 100% { opacity: 0.8; }
                    50% { opacity: 0.6; }
                }
                @keyframes slide-up {
                    from { transform: translateY(30px); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes scroll-down {
                    0% { transform: translateY(0); opacity: 1; }
                    100% { transform: translateY(15px); opacity: 0; }
                }
                .animate-float { animation: float linear infinite; }
                .animate-gradient-shift { animation: gradient-shift 3s ease-in-out infinite; }
                .animate-slide-up { animation: slide-up 0.8s ease-out forwards; }
                .animate-slide-up-delay { animation: slide-up 0.8s ease-out 0.2s forwards; opacity: 0; }
                .animate-fade-in-delay { animation: slide-up 0.8s ease-out 0.4s forwards; opacity: 0; }
                .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
                .animate-scroll-down { animation: scroll-down 2s ease-in-out infinite; }
            `}</style>
        </div>
    );
};

export default Hero;
