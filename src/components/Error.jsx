import React, { useState, useEffect } from 'react';
import { BookOpen, Home, Search, RefreshCw, Sparkles, Star, Heart, Moon, Sun } from 'lucide-react';

const Error = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [sparkles, setSparkles] = useState([]);
    const [floatingBooks, setFloatingBooks] = useState([]);
    const [pulseElements, setPulseElements] = useState([]);

    useEffect(() => {
        setIsVisible(true);
        
        // Generate random sparkles
        const generateSparkles = () => {
            const newSparkles = [];
            for (let i = 0; i < 30; i++) {
                newSparkles.push({
                    id: i,
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    size: Math.random() * 6 + 3,
                    delay: Math.random() * 3,
                    duration: Math.random() * 2 + 1
                });
            }
            setSparkles(newSparkles);
        };

        // Generate floating books
        const generateFloatingBooks = () => {
            const newBooks = [];
            for (let i = 0; i < 15; i++) {
                newBooks.push({
                    id: i,
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    size: Math.random() * 20 + 15,
                    delay: Math.random() * 4,
                    duration: Math.random() * 3 + 2
                });
            }
            setFloatingBooks(newBooks);
        };

        // Generate pulse elements
        const generatePulseElements = () => {
            const newElements = [];
            for (let i = 0; i < 10; i++) {
                newElements.push({
                    id: i,
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    size: Math.random() * 100 + 50,
                    delay: Math.random() * 2
                });
            }
            setPulseElements(newElements);
        };

        generateSparkles();
        generateFloatingBooks();
        generatePulseElements();
        
        const sparkleInterval = setInterval(generateSparkles, 4000);
        const bookInterval = setInterval(generateFloatingBooks, 5000);
        
        return () => {
            clearInterval(sparkleInterval);
            clearInterval(bookInterval);
        };
    }, []);

    const handleGoHome = () => {
        window.location.href = '/';
    };

    const handleSearch = () => {
        window.location.href = '/search';
    };

    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-50 relative overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                
                {/* Pulse Elements */}
                {pulseElements.map((element) => (
                    <div
                        key={`pulse-${element.id}`}
                        className="absolute animate-ping opacity-10"
                        style={{
                            left: `${element.x}%`,
                            top: `${element.y}%`,
                            width: `${element.size}px`,
                            height: `${element.size}px`,
                            animationDelay: `${element.delay}s`,
                            animationDuration: '3s'
                        }}
                    >
                        <div className="w-full h-full bg-[#3AB549] rounded-full"></div>
                    </div>
                ))}

                {/* Floating Books with More Animation */}
                {floatingBooks.map((book) => (
                    <div
                        key={`book-${book.id}`}
                        className="absolute animate-bounce opacity-20"
                        style={{
                            left: `${book.x}%`,
                            top: `${book.y}%`,
                            animationDelay: `${book.delay}s`,
                            animationDuration: `${book.duration}s`
                        }}
                    >
                        <div className="animate-spin" style={{ animationDuration: '6s' }}>
                            <BookOpen 
                                className="text-[#3AB549]"
                                style={{ width: `${book.size}px`, height: `${book.size}px` }}
                            />
                        </div>
                    </div>
                ))}
                
                {/* Enhanced Sparkles */}
                {sparkles.map((sparkle) => (
                    <div
                        key={`sparkle-${sparkle.id}`}
                        className="absolute animate-pulse"
                        style={{
                            left: `${sparkle.x}%`,
                            top: `${sparkle.y}%`,
                            animationDelay: `${sparkle.delay}s`,
                            animationDuration: `${sparkle.duration}s`
                        }}
                    >
                        <div className="animate-spin" style={{ animationDuration: '4s' }}>
                            <Sparkles 
                                className="text-yellow-400 opacity-70"
                                style={{ width: `${sparkle.size}px`, height: `${sparkle.size}px` }}
                            />
                        </div>
                    </div>
                ))}

                {/* Floating Hearts */}
                <div className="absolute top-32 left-16 animate-bounce opacity-30" style={{ animationDelay: '0.5s', animationDuration: '2s' }}>
                    <Heart className="w-8 h-8 text-[#3AB549] animate-pulse" />
                </div>
                <div className="absolute bottom-32 right-16 animate-bounce opacity-30" style={{ animationDelay: '1.5s', animationDuration: '2.5s' }}>
                    <Heart className="w-6 h-6 text-[#3AB549] animate-pulse" />
                </div>

                {/* Floating Moons */}
                <div className="absolute top-48 right-24 animate-bounce opacity-25" style={{ animationDelay: '1s', animationDuration: '3s' }}>
                    <Moon className="w-10 h-10 text-[#3AB549] animate-spin" style={{ animationDuration: '8s' }} />
                </div>
                <div className="absolute bottom-48 left-24 animate-bounce opacity-25" style={{ animationDelay: '2s', animationDuration: '3.5s' }}>
                    <Sun className="w-8 h-8 text-[#3AB549] animate-spin" style={{ animationDuration: '6s' }} />
                </div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
                <div className={`max-w-2xl mx-auto text-center transform transition-all duration-1500 ${
                    isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'
                }`}>
                    
                    {/* Error Number with Enhanced Glow Effect */}
                    <div className="relative mb-8">
                        <div className="absolute inset-0 bg-[#3AB549] rounded-full blur-3xl opacity-30 animate-pulse"></div>
                        <div className="absolute inset-0 bg-[#3AB549] rounded-full blur-2xl opacity-20 animate-ping"></div>
                        <h1 className="text-8xl md:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#3AB549] to-[#2d8f3a] relative animate-pulse">
                            <span className="inline-block animate-bounce" style={{ animationDelay: '0s' }}>4</span>
                            <span className="inline-block animate-bounce" style={{ animationDelay: '0.2s' }}>0</span>
                            <span className="inline-block animate-bounce" style={{ animationDelay: '0.4s' }}>4</span>
                        </h1>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="animate-spin" style={{ animationDuration: '3s' }}>
                                <Star className="w-16 h-16 text-yellow-400 animate-pulse" />
                            </div>
                        </div>
                    </div>

                    {/* Islamic Greeting with Animation */}
                    <div className="mb-6 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 animate-slideInLeft">
                            আস্সালামু আলাইকুম
                        </h2>
                        <p className="text-lg text-gray-600 animate-slideInRight">
                            দুঃখিত! আপনার খোঁজা পৃষ্ঠাটি খুঁজে পাওয়া যাচ্ছে না
                        </p>
                    </div>

                    {/* Enhanced Decorative Islamic Pattern */}
                    <div className="mb-8 flex justify-center">
                        <div className="relative">
                            <div className="w-40 h-1 bg-gradient-to-r from-transparent via-[#3AB549] to-transparent rounded-full animate-pulse"></div>
                            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-[#3AB549] rounded-full animate-ping"></div>
                        </div>
                    </div>

                    {/* Description with Stagger Animation */}
                    <div className="mb-10 space-y-3">
                        <p className="text-gray-600 leading-relaxed animate-fadeInUp" style={{ animationDelay: '0.8s' }}>
                            হয়তো পৃষ্ঠাটি সরানো হয়েছে, নাম পরিবর্তন করা হয়েছে, বা সাময়িকভাবে অনুপলব্ধ।
                        </p>
                        <p className="text-gray-600 leading-relaxed animate-fadeInUp" style={{ animationDelay: '1s' }}>
                            আমাদের বিশাল ইসলামিক বইয়ের সংগ্রহ দেখুন এবং জ্ঞানের নূর খুঁজে নিন।
                        </p>
                    </div>

                    {/* Enhanced Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp" style={{ animationDelay: '1.2s' }}>
                        <button 
                            onClick={handleGoHome}
                            className="group relative px-8 py-4 bg-gradient-to-r from-[#3AB549] to-[#2d8f3a] text-white font-semibold rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all duration-300 overflow-hidden animate-pulse hover:animate-none"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#2d8f3a] to-[#3AB549] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                            <div className="relative flex items-center gap-3">
                                <Home className="w-5 h-5 group-hover:animate-bounce" />
                                <span>হোম পেজে ফিরুন</span>
                            </div>
                        </button>

                        <button 
                            onClick={handleSearch}
                            className="group px-8 py-4 bg-white text-[#3AB549] font-semibold rounded-xl shadow-lg hover:shadow-2xl border-2 border-[#3AB549] transform hover:scale-110 transition-all duration-300 hover:bg-[#3AB549] hover:text-white animate-pulse hover:animate-none"
                        >
                            <div className="flex items-center gap-3">
                                <Search className="w-5 h-5 group-hover:animate-spin" />
                                <span>বই খুঁজুন</span>
                            </div>
                        </button>

                        <button 
                            onClick={handleRefresh}
                            className="group px-6 py-4 bg-gray-100 text-gray-600 font-semibold rounded-xl shadow-md hover:shadow-xl transform hover:scale-110 transition-all duration-300 hover:bg-[#3AB549] hover:text-white animate-pulse hover:animate-none"
                        >
                            <div className="flex items-center gap-3">
                                <RefreshCw className="w-5 h-5 group-hover:animate-spin group-hover:scale-125" />
                                <span>পুনরায় চেষ্টা</span>
                            </div>
                        </button>
                    </div>

                    {/* Enhanced Help Contact */}
                    <div className="mt-12 p-6 bg-white/70 backdrop-blur-lg rounded-2xl shadow-2xl border border-[#3AB549]/20 animate-fadeInUp" style={{ animationDelay: '1.4s' }}>
                        <h3 className="text-lg font-semibold text-gray-800 mb-3 animate-bounce">সাহায্য প্রয়োজন?</h3>
                        <p className="text-gray-600 mb-4 animate-fadeIn">
                            আমাদের সাথে যোগাযোগ করুন যেকোনো সময়
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <a 
                                href="tel:+8801997980744" 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3AB549] text-white rounded-lg hover:bg-[#2d8f3a] transition-all duration-300 transform hover:scale-105 animate-pulse hover:animate-none shadow-lg hover:shadow-xl"
                            >
                                <span className="text-lg animate-bounce">📞</span>
                                <span>+8801997980744</span>
                            </a>
                            <div className="text-gray-500 text-sm animate-pulse">
                                24/7 কাস্টমার সাপোর্ট
                            </div>
                        </div>
                    </div>

                    {/* Footer Message */}
                    <div className="mt-8 text-center animate-fadeIn" style={{ animationDelay: '1.6s' }}>
                        <p className="text-gray-500 text-sm animate-pulse">
                            "পড়ো তোমার প্রভুর নামে যিনি সৃষ্টি করেছেন" - আল কুরআন
                        </p>
                    </div>
                </div>
            </div>

            {/* Enhanced Floating Animation Elements */}
            <div className="absolute bottom-10 left-10 animate-float">
                <div className="w-20 h-20 bg-gradient-to-br from-[#3AB549]/20 to-[#3AB549]/30 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute top-20 right-10 animate-float" style={{ animationDelay: '1s' }}>
                <div className="w-16 h-16 bg-gradient-to-br from-[#3AB549]/20 to-[#3AB549]/30 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute bottom-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-12 h-12 bg-gradient-to-br from-[#3AB549]/30 to-[#3AB549]/40 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute top-1/2 left-5 animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="w-14 h-14 bg-gradient-to-br from-[#3AB549]/15 to-[#3AB549]/25 rounded-full animate-pulse"></div>
            </div>
            <div className="absolute bottom-20 left-1/2 animate-float" style={{ animationDelay: '0.5s' }}>
                <div className="w-18 h-18 bg-gradient-to-br from-[#3AB549]/25 to-[#3AB549]/35 rounded-full animate-pulse"></div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-30px) rotate(180deg); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideInLeft {
                    from { opacity: 0; transform: translateX(-50px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(50px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                .animate-fadeIn {
                    animation: fadeIn 1s ease-out forwards;
                }
                .animate-fadeInUp {
                    animation: fadeInUp 1s ease-out forwards;
                }
                .animate-slideInLeft {
                    animation: slideInLeft 1s ease-out forwards;
                }
                .animate-slideInRight {
                    animation: slideInRight 1s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Error;