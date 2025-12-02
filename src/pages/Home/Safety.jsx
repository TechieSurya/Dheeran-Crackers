import React from 'react';

const Safety = () => {
    const features = [
        { id: 1, icon: '🏅', title: 'ISI Certified', desc: 'All products meet ISI standards', gradient: 'from-blue-500 to-cyan-500' },
        { id: 2, icon: '🌱', title: 'Eco-Friendly', desc: 'Low smoke & pollution control', gradient: 'from-green-500 to-emerald-500' },
        { id: 3, icon: '👨‍👩‍👧‍👦', title: 'Safe for Kids', desc: 'Child-safe with instructions', gradient: 'from-red-500 to-pink-500' },
        { id: 4, icon: '✅', title: 'Quality Assured', desc: 'Premium from trusted makers', gradient: 'from-purple-500 to-violet-500' },
        { id: 5, icon: '🔒', title: 'Safe Packaging', desc: 'Secure packaging design', gradient: 'from-orange-500 to-yellow-500' },
        { id: 6, icon: '📋', title: 'Usage Guidelines', desc: 'Detailed safety instructions', gradient: 'from-teal-500 to-cyan-500' }
    ];

    const stats = [
        { value: '10K+', label: 'Happy Customers', gradient: 'from-blue-600 to-cyan-600' },
        { value: '100%', label: 'ISI Certified', gradient: 'from-green-600 to-emerald-600' },
        { value: '5 Star', label: 'Avg Rating', gradient: 'from-yellow-500 to-orange-500' },
        { value: '24/7', label: 'Support', gradient: 'from-purple-600 to-pink-600' }
    ];

    return (
        <div className="relative py-20 px-5 bg-gradient-to-br from-purple-100 via-white to-teal-100 overflow-hidden">
            {/* Decorative Wave Background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#a78bfa" fillOpacity="0.2" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                </svg>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <span className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500
                    text-white text-sm font-bold mb-5 shadow-lg animate-pulse-slow">
                        🛡️ Your Safety, Our Priority
                    </span>
                    <h2 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-pink-600 to-teal-600 
                    bg-clip-text text-transparent mb-4">
                        Safety & Quality Promise
                    </h2>
                    <p className="text-gray-700 text-xl font-medium">Every product meets highest safety standards</p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {features.map((feature) => (
                        <div key={feature.id} className="group relative bg-white/80 backdrop-blur-md p-8 rounded-2xl text-center
                        shadow-xl border border-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">

                            {/* Gradient Glow */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 
                            group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`} />

                            <div className={`relative w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-5
                            bg-gradient-to-br ${feature.gradient} text-white text-4xl
                            group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                                {feature.icon}
                                {/* Icon Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} rounded-2xl blur-lg opacity-50 -z-10`} />
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent 
                            group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-600 
                            group-hover:to-teal-600 transition-all duration-300">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed font-medium">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="relative bg-white/90 backdrop-blur-md p-8 rounded-2xl text-center
                        shadow-xl border border-white hover:shadow-2xl transition-all duration-300 hover:scale-105 overflow-hidden">

                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-5`} />

                            <div className={`relative text-5xl font-extrabold mb-2 bg-gradient-to-r ${stat.gradient} 
                            bg-clip-text text-transparent`}>
                                {stat.value}
                            </div>
                            <div className="relative text-gray-700 font-semibold tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>

                <div className="relative bg-gradient-to-br from-teal-50 to-purple-50 p-10 rounded-3xl 
                border-2 border-teal-200 shadow-2xl overflow-hidden">
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-teal-600" />
                    </div>

                    <h3 className="relative text-3xl font-extrabold text-center mb-10
                    bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent">
                        🔥 Safety Tips
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {[
                            'Light crackers in open areas',
                            'Keep water buckets nearby',
                            'Never hold while lighting',
                            'Supervise children always'
                        ].map((tip, index) => (
                            <div key={index} className="group flex items-center gap-4 bg-white/90 backdrop-blur-sm p-5 rounded-xl
                            shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                                <span className={`flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-teal-500
                                text-white rounded-full flex items-center justify-center text-xl font-bold shadow-md
                                group-hover:rotate-12 transition-transform duration-300`}>
                                    {index + 1}
                                </span>
                                <p className="text-gray-800 font-semibold leading-tight">{tip}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes pulse-slow {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: 0.9; transform: scale(1.05); }
                }
                .animate-pulse-slow {
                    animation: pulse-slow 3s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
};

export default Safety;
