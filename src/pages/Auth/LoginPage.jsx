import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Lock, Mail, BookOpen, ArrowRight, Check, AlertCircle } from 'lucide-react';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [focusedField, setFocusedField] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [isValid, setIsValid] = useState({ email: false, password: false });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Real-time validation
    if (name === 'email') {
      setIsValid(prev => ({
        ...prev,
        email: validateEmail(value)
      }));
      if (formErrors.email && validateEmail(value)) {
        setFormErrors(prev => ({ ...prev, email: '' }));
      }
    }

    if (name === 'password') {
      setIsValid(prev => ({
        ...prev,
        password: value.length >= 6
      }));
      if (formErrors.password && value.length >= 6) {
        setFormErrors(prev => ({ ...prev, password: '' }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validation
    const errors = {};
    if (!validateEmail(formData.email)) {
      errors.email = 'বৈধ ইমেইল ঠিকানা লিখুন';
    }
    if (formData.password.length < 6) {
      errors.password = 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Login submitted:', formData);
      setIsLoading(false);
    }, 2000);
  };

  const FloatingParticle = ({ delay, size, left, top, duration }) => (
    <div
      className={`absolute w-${size} h-${size} bg-[#3AB549] rounded-full opacity-20 animate-float`}
      style={{
        left: `${left}%`,
        top: `${top}%`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      }}
    />
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <FloatingParticle delay={0} size="2" left={10} top={20} duration={4} />
        <FloatingParticle delay={1} size="1" left={85} top={15} duration={6} />
        <FloatingParticle delay={2} size="3" left={75} top={70} duration={5} />
        <FloatingParticle delay={3} size="1" left={15} top={80} duration={7} />
        <FloatingParticle delay={4} size="2" left={90} top={40} duration={4} />
      </div>

      {/* Background Pattern with Enhanced Animation */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-6xl text-[#3AB549] animate-pulse-slow">📚</div>
        <div className="absolute top-40 right-20 text-4xl text-[#3AB549] animate-bounce-custom" style={{animationDelay: '0.5s'}}>🕌</div>
        <div className="absolute bottom-32 left-20 text-5xl text-[#3AB549] animate-float" style={{animationDelay: '1s'}}>📖</div>
        <div className="absolute bottom-20 right-40 text-3xl text-[#3AB549] animate-twinkle" style={{animationDelay: '1.5s'}}>✨</div>
        <div className="absolute top-1/2 left-1/4 text-2xl text-[#3AB549] animate-pulse-slow" style={{animationDelay: '2s'}}>🌙</div>
        <div className="absolute top-3/4 right-1/3 text-3xl text-[#3AB549] animate-rotate" style={{animationDelay: '2.5s'}}>⭐</div>
      </div>

      <div className={`w-full max-w-md relative transition-all duration-1000 ${mounted ? 'animate-slide-in' : 'opacity-0 translate-y-10'}`}>
        {/* Logo/Brand Section with Enhanced Animation */}
        <div className="text-center mb-8">
          <div className="relative">
            <div className="bg-[#3AB549] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl animate-logo-bounce relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              <BookOpen size={32} className="text-white animate-book-flip" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#3AB549] rounded-full animate-ping opacity-75"></div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2 animate-title-wave">
            আই পিপাসা বই ভান্ডার
          </h1>
          <p className="text-gray-600 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            আপনার অ্যাকাউন্টে প্রবেশ করুন
          </p>
        </div>

        {/* Login Form with Glass Effect */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-gray-100/50 animate-card-appear relative overflow-hidden">
          {/* Animated Border */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#3AB549]/20 via-transparent to-[#3AB549]/20 animate-border-flow pointer-events-none"></div>
          
          <div className="space-y-6 relative z-10">
            {/* Email Field with Enhanced Interactions */}
            <div className="animate-field-appear" style={{animationDelay: '0.1s'}}>
              <label className="block text-gray-700 font-semibold mb-2 transition-colors duration-300">
                ইমেইল ঠিকানা
              </label>
              <div className={`relative transform transition-all duration-500 ${
                focusedField === 'email' ? 'scale-105' : ''
              }`}>
                <Mail 
                  size={20} 
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300 z-10 ${
                    focusedField === 'email' ? 'text-[#3AB549] animate-pulse' : 'text-gray-400'
                  }`} 
                />
                {isValid.email && (
                  <Check size={16} className="absolute right-12 top-1/2 transform -translate-y-1/2 text-[#3AB549] animate-check-appear" />
                )}
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField('')}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-xl focus:outline-none transition-all duration-500 bg-white/50 backdrop-blur-sm ${
                    formErrors.email
                      ? 'border-red-400 shadow-lg shadow-red-400/20'
                      : focusedField === 'email' 
                        ? 'border-[#3AB549] shadow-lg shadow-[#3AB549]/20' 
                        : 'border-gray-200 hover:border-gray-300'
                  } ${isValid.email ? 'pr-16' : ''}`}
                  placeholder="আপনার ইমেইল লিখুন"
                />
                {formErrors.email && (
                  <div className="flex items-center mt-1 text-red-500 text-sm animate-error-appear">
                    <AlertCircle size={14} className="mr-1" />
                    {formErrors.email}
                  </div>
                )}
              </div>
            </div>

            {/* Password Field with Enhanced Interactions */}
            <div className="animate-field-appear" style={{animationDelay: '0.2s'}}>
              <label className="block text-gray-700 font-semibold mb-2">
                পাসওয়ার্ড
              </label>
              <div className={`relative transform transition-all duration-500 ${
                focusedField === 'password' ? 'scale-105' : ''
              }`}>
                <Lock 
                  size={20} 
                  className={`absolute left-3 top-1/2 transform -translate-y-1/2 transition-all duration-300 z-10 ${
                    focusedField === 'password' ? 'text-[#3AB549] animate-pulse' : 'text-gray-400'
                  }`} 
                />
                {isValid.password && (
                  <Check size={16} className="absolute right-12 top-1/2 transform -translate-y-1/2 text-[#3AB549] animate-check-appear" />
                )}
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField('')}
                  className={`w-full pl-12 pr-12 py-3 border-2 rounded-xl focus:outline-none transition-all duration-500 bg-white/50 backdrop-blur-sm ${
                    formErrors.password
                      ? 'border-red-400 shadow-lg shadow-red-400/20'
                      : focusedField === 'password' 
                        ? 'border-[#3AB549] shadow-lg shadow-[#3AB549]/20' 
                        : 'border-gray-200 hover:border-gray-300'
                  }`}
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute right-3 top-1/2 transform -translate-y-1/2 transition-all duration-300 hover:scale-110 ${
                    isValid.password ? 'right-10' : 'right-3'
                  } ${showPassword ? 'text-[#3AB549]' : 'text-gray-400 hover:text-[#3AB549]'}`}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                {formErrors.password && (
                  <div className="flex items-center mt-1 text-red-500 text-sm animate-error-appear">
                    <AlertCircle size={14} className="mr-1" />
                    {formErrors.password}
                  </div>
                )}
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <label className="flex items-center cursor-pointer hover:scale-105 transition-transform duration-300">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-[#3AB549] border-2 border-gray-300 rounded focus:ring-[#3AB549] focus:ring-2 transition-all duration-300"
                />
                <span className="ml-2 text-gray-700 font-medium">আমাকে মনে রাখুন</span>
              </label>
              <button
                type="button"
                className="text-[#3AB549] hover:text-[#2d9639] font-medium transition-all duration-300 hover:underline hover:scale-105"
              >
                পাসওয়ার্ড ভুলে গেছেন?
              </button>
            </div>

            {/* Login Button with Loading State */}
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-500 transform flex items-center justify-center gap-2 group relative overflow-hidden ${
                isLoading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-[#3AB549] hover:bg-[#2d9639] hover:scale-105 hover:shadow-2xl active:scale-95'
              } text-white animate-fade-in-up`}
              style={{animationDelay: '0.4s'}}
            >
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  লগ ইন হচ্ছে...
                </>
              ) : (
                <>
                  প্রবেশ করুন
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="mt-6 text-center animate-fade-in-up" style={{animationDelay: '0.5s'}}>
            <p className="text-gray-600">
              নতুন অ্যাকাউন্ট প্রয়োজন?
              <a href='/register'
                className="ml-2 text-[#3AB549] hover:text-[#2d9639] font-semibold transition-all duration-300 hover:underline hover:scale-105 inline-block"
              >
                সাইন আপ করুন
              </a>
            </p>
          </div>

          {/* Divider with Animation */}
          <div className="relative my-6 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 animate-expand"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500">অথবা</span>
            </div>
          </div>

          {/* Social Login Options with Stagger Animation */}
          <div className="space-y-3">
            <button
              type="button"
              className="w-full border-2 border-gray-200 hover:border-[#3AB549] text-gray-700 hover:text-[#3AB549] py-3 px-6 rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3 group animate-fade-in-up bg-white/50 backdrop-blur-sm"
              style={{animationDelay: '0.7s'}}
            >
              <div className="w-5 h-5 text-red-500 group-hover:animate-bounce-gentle">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
              </div>
              গুগল দিয়ে প্রবেশ করুন
            </button>
            
            <button
              type="button"
              className="w-full border-2 border-gray-200 hover:border-[#3AB549] text-gray-700 hover:text-[#3AB549] py-3 px-6 rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-3 group animate-fade-in-up bg-white/50 backdrop-blur-sm"
              style={{animationDelay: '0.8s'}}
            >
              <div className="w-5 h-5 text-blue-600 group-hover:animate-bounce-gentle">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              ফেসবুক দিয়ে প্রবেশ করুন
            </button>
          </div>

          {/* Quick Access with Enhanced Animation */}
          <div className="mt-6 p-4 bg-gradient-to-r from-[#3AB549]/5 to-[#3AB549]/10 rounded-xl animate-fade-in-up backdrop-blur-sm" style={{animationDelay: '0.9s'}}>
            <h3 className="text-[#3AB549] font-semibold mb-2 text-center">দ্রুত প্রবেশ</h3>
            <p className="text-gray-600 text-sm text-center mb-3">
              আপনার প্রিয় বইগুলি সংরক্ষণ করুন এবং দ্রুত অর্ডার করুন
            </p>
            <div className="flex justify-center gap-4 text-2xl">
              <span className="animate-bounce-sequence" style={{animationDelay: '0s'}}>📚</span>
              <span className="animate-bounce-sequence" style={{animationDelay: '0.2s'}}>❤️</span>
              <span className="animate-bounce-sequence" style={{animationDelay: '0.4s'}}>🛒</span>
            </div>
          </div>
        </div>

        {/* Footer Text */}
        <div className="text-center mt-6 text-gray-500 text-sm animate-fade-in-up" style={{animationDelay: '1s'}}>
          <p>© ২০২৫ ইসলামিক বই ভান্ডার। সর্বস্বত্ব সংরক্ষিত।</p>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-in {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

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

        @keyframes card-appear {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes field-appear {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes logo-bounce {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-5px) scale(1.02); }
        }

        @keyframes book-flip {
          0%, 100% { transform: rotateY(0deg); }
          25% { transform: rotateY(-15deg); }
          75% { transform: rotateY(15deg); }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        @keyframes title-wave {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }

        @keyframes bounce-custom {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          33% { transform: translateY(-10px) translateX(5px); }
          66% { transform: translateY(5px) translateX(-5px); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
        }

        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes border-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes check-appear {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes error-appear {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes expand {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes bounce-sequence {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-15px); }
        }

        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }

        .animate-slide-in {
          animation: slide-in 0.8s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-card-appear {
          animation: card-appear 0.8s ease-out;
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }

        .animate-field-appear {
          animation: field-appear 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-logo-bounce {
          animation: logo-bounce 2s ease-in-out infinite;
        }

        .animate-book-flip {
          animation: book-flip 3s ease-in-out infinite;
        }

        .animate-shimmer {
          animation: shimmer 2s linear infinite;
        }

        .animate-title-wave {
          animation: title-wave 3s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-bounce-custom {
          animation: bounce-custom 2s ease-in-out infinite;
        }

        .animate-float {
          animation: float 4s ease-in-out infinite;
        }

        .animate-twinkle {
          animation: twinkle 2s ease-in-out infinite;
        }

        .animate-rotate {
          animation: rotate 10s linear infinite;
        }

        .animate-border-flow {
          animation: border-flow 3s ease infinite;
          background-size: 200% 200%;
        }

        .animate-check-appear {
          animation: check-appear 0.3s ease-out;
        }

        .animate-error-appear {
          animation: error-appear 0.3s ease-out;
        }

        .animate-expand {
          animation: expand 0.8s ease-out;
        }

        .animate-bounce-sequence {
          animation: bounce-sequence 2s ease-in-out infinite;
        }

        .animate-bounce-gentle {
          animation: bounce-gentle 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;