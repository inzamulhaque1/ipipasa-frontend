import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, User, Lock, Mail, BookOpen, ArrowRight, Phone, MapPin, Sparkles, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    confirmPassword: ''
  });
  const [focusedField, setFocusedField] = useState('');
  const [agreeTo, setAgreeTo] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Registration submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-emerald-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-[#3AB549]/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-white/5 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-16 w-40 h-40 bg-[#3AB549]/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-white/3 rounded-full blur-xl animate-bounce delay-500"></div>
        
        {/* Animated Islamic patterns */}
        <div className="absolute top-1/4 left-10 text-4xl text-[#3AB549] animate-spin-slow">✦</div>
        <div className="absolute top-1/3 right-16 text-3xl text-white animate-float delay-1000">☪</div>
        <div className="absolute bottom-1/4 left-1/4 text-2xl text-[#3AB549]/15 animate-pulse delay-2000">✧</div>
        <div className="absolute top-2/3 right-1/3 text-3xl text-white animate-float delay-1500">✦</div>
        
        {/* Grid pattern overlay */}
              </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className={`w-full max-w-lg transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-[#3AB549] rounded-full blur-xl opacity-50 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-[#3AB549] to-emerald-600 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
                <BookOpen size={40} className="text-white animate-bounce-gentle" />
                <Sparkles size={16} className="absolute -top-2 -right-2 text-yellow-300 animate-pulse" />
              </div>
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-3 animate-fade-in-up">
              <span className="bg-gradient-to-r from-white to-green-100 bg-clip-text text-transparent">
                ইসলামিক বই ভান্ডার
              </span>
            </h1>
            <p className="text-green-100 text-lg animate-fade-in-up delay-200">
              জ্ঞানের আলোয় আলোকিত হোন
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#3AB549] to-emerald-400 mx-auto mt-4 rounded-full animate-scale-in delay-400"></div>
          </div>

          {/* Main Form Card */}
          <div className="relative">
            {/* Glassmorphism effect */}
            <div className="absolute inset-0 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl"></div>
            
            <div className="relative p-8 rounded-3xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Full Name */}
                <div className="animate-slide-in-left delay-100">
                  <label className="block text-white font-medium mb-3 text-sm">
                    পূর্ণ নাম *
                  </label>
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'fullName' ? 'opacity-50' : ''}`}></div>
                    <div className="relative">
                      <User size={20} className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${focusedField === 'fullName' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('fullName')}
                        onBlur={() => setFocusedField('')}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15"
                        placeholder="আপনার পূর্ণ নাম লিখুন"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="animate-slide-in-right delay-200">
                  <label className="block text-white font-medium mb-3 text-sm">
                    ইমেইল ঠিকানা *
                  </label>
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'email' ? 'opacity-50' : ''}`}></div>
                    <div className="relative">
                      <Mail size={20} className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${focusedField === 'email' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField('')}
                        className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15"
                        placeholder="example@email.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Phone & Address Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="animate-slide-in-left delay-300">
                    <label className="block text-white font-medium mb-3 text-sm">
                      মোবাইল নম্বর *
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'phone' ? 'opacity-50' : ''}`}></div>
                      <div className="relative">
                        <Phone size={20} className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${focusedField === 'phone' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('phone')}
                          onBlur={() => setFocusedField('')}
                          className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15"
                          placeholder="০১৭১২৩৪৫৬১৮"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="animate-slide-in-right delay-300">
                    <label className="block text-white font-medium mb-3 text-sm">
                      ঠিকানা
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'address' ? 'opacity-50' : ''}`}></div>
                      <div className="relative">
                        <MapPin size={20} className={`absolute left-4 top-4 transition-all duration-300 ${focusedField === 'address' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                        <textarea
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('address')}
                          onBlur={() => setFocusedField('')}
                          rows={2}
                          className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15 resize-none"
                          placeholder="আপনার সম্পূর্ণ ঠিকানা"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Password Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Password */}
                  <div className="animate-slide-in-left delay-400">
                    <label className="block text-white font-medium mb-3 text-sm">
                      পাসওয়ার্ড *
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'password' ? 'opacity-50' : ''}`}></div>
                      <div className="relative">
                        <Lock size={20} className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${focusedField === 'password' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('password')}
                          onBlur={() => setFocusedField('')}
                          className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15"
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#3AB549] transition-all duration-300 hover:scale-110"
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="animate-slide-in-right delay-400">
                    <label className="block text-white font-medium mb-3 text-sm">
                      পাসওয়ার্ড নিশ্চিত করুন *
                    </label>
                    <div className="relative group">
                      <div className={`absolute inset-0 bg-gradient-to-r from-[#3AB549] to-emerald-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300 ${focusedField === 'confirmPassword' ? 'opacity-50' : ''}`}></div>
                      <div className="relative">
                        <Lock size={20} className={`absolute left-4 top-1/2 transform -translate-y-1/2 transition-all duration-300 ${focusedField === 'confirmPassword' ? 'text-[#3AB549] scale-110' : 'text-gray-400'}`} />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleInputChange}
                          onFocus={() => setFocusedField('confirmPassword')}
                          onBlur={() => setFocusedField('')}
                          className="w-full pl-12 pr-12 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/50 focus:outline-none focus:border-[#3AB549] focus:bg-white/15 transition-all duration-300 hover:bg-white/15"
                          placeholder="••••••••"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#3AB549] transition-all duration-300 hover:scale-110"
                        >
                          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Terms & Conditions */}
                <div className="animate-fade-in delay-500">
                  <label className="flex items-start cursor-pointer group">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={agreeTo}
                        onChange={(e) => setAgreeTo(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
                        agreeTo 
                          ? 'bg-[#3AB549] border-[#3AB549] scale-110' 
                          : 'border-white/30 hover:border-[#3AB549]'
                      }`}>
                        {agreeTo && <Check size={16} className="text-white animate-scale-in" />}
                      </div>
                    </div>
                    <span className="ml-4 text-white text-sm leading-relaxed">
                      আমি 
                      <button type="button" className="text-[#3AB549] hover:text-emerald-400 font-medium transition-colors duration-300 mx-1 hover:underline">
                        নিয়মাবলী ও শর্তাদি
                      </button>
                      এবং 
                      <button type="button" className="text-[#3AB549] hover:text-emerald-400 font-medium transition-colors duration-300 mx-1 hover:underline">
                        গোপনীয়তা নীতি
                      </button>
                      মেনে নিচ্ছি।
                    </span>
                  </label>
                </div>

                {/* Register Button */}
                <button
                  type="submit"
                  disabled={!agreeTo}
                  className={`w-full py-4 px-6 rounded-2xl font-semibold transition-all duration-500 transform flex items-center justify-center gap-3 group relative overflow-hidden animate-fade-in delay-600 ${
                    agreeTo 
                      ? 'bg-gradient-to-r from-[#3AB549] to-emerald-600 hover:from-emerald-600 hover:to-[#3AB549] text-white hover:scale-105 hover:shadow-2xl shadow-[#3AB549]/30' 
                      : 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <span className="relative z-10">অ্যাকাউন্ট তৈরি করুন</span>
                  <ArrowRight size={20} className={`relative z-10 transition-transform duration-300 ${agreeTo ? 'group-hover:translate-x-2' : ''}`} />
                </button>

                {/* Login Link */}
                <div className="text-center animate-fade-in delay-700">
                  <p className="text-white">
                    ইতিমধ্যে অ্যাকাউন্ট আছে?
                    <Link to={'/login'}><button 
                      type="button"
                      className="ml-2 text-[#3AB549] hover:text-emerald-400 font-semibold transition-all duration-300 hover:underline hover:scale-105 inline-block"
                    >
                      লগইন করুন
                    </button></Link>
                  </p>
                </div>
              </form>

              {/* Benefits Section */}
              <div className="mt-8 p-6 bg-gradient-to-r from-white/5 to-[#3AB549]/10 backdrop-blur-sm rounded-2xl border border-white/10 animate-fade-in delay-800">
                <h3 className="text-[#3AB549] font-semibold mb-4 text-center flex items-center justify-center gap-2">
                  <Sparkles size={18} className="animate-pulse" />
                  সদস্যতার সুবিধা
                  <Sparkles size={18} className="animate-pulse delay-500" />
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm text-white">
                  {[
                    { icon: '🚀', text: 'দ্রুত অর্ডার' },
                    { icon: '💰', text: 'বিশেষ ছাড়' },
                    { icon: '📱', text: 'অর্ডার ট্র্যাকিং' },
                    { icon: '❤️', text: 'উইশলিস্ট' }
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3 animate-slide-in-up" style={{animationDelay: `${800 + index * 100}ms`}}>
                      <span className="text-lg animate-bounce-gentle" style={{animationDelay: `${index * 200}ms`}}>
                        {benefit.icon}
                      </span>
                      <span>{benefit.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-8 text-white/50 text-sm animate-fade-in delay-1000">
            <p>© ২০২৫ ইসলামিক বই ভান্ডার। সর্বস্বত্ব সংরক্ষিত।</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-in-left {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes bounce-gentle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(5deg);
          }
          66% {
            transform: translateY(5px) rotate(-5deg);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .animate-fade-in {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-left {
          animation: slide-in-left 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-right {
          animation: slide-in-right 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in-up {
          animation: slide-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out forwards;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
        .delay-300 { animation-delay: 300ms; }
        .delay-400 { animation-delay: 400ms; }
        .delay-500 { animation-delay: 500ms; }
        .delay-600 { animation-delay: 600ms; }
        .delay-700 { animation-delay: 700ms; }
        .delay-800 { animation-delay: 800ms; }
        .delay-1000 { animation-delay: 1000ms; }
        .delay-1500 { animation-delay: 1500ms; }
        .delay-2000 { animation-delay: 2000ms; }
      `}</style>
    </div>
  );
};

export default RegisterPage;