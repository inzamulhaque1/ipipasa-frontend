/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Heart, 
  Users, 
  Star, 
  Award, 
  Shield, 
  Truck, 
  Clock, 
  Phone, 
  Mail, 
  MapPin, 
  Target, 
  Eye, 
  CheckCircle,
  Sparkles,
  Globe,
  MessageCircle,
  TrendingUp,
  BookMarked,
  User,
  Calendar,
  Zap,
  Gift,
  Lock,
  Headphones,
  CreditCard,
  RefreshCw,
  Package,
  ThumbsUp,
  Camera,
  Download,
  Search,
  Filter
} from 'lucide-react';

const AboutPage = () => {
  const [visibleSection, setVisibleSection] = useState(0);
  const [counters, setCounters] = useState({
    books: 0,
    customers: 0,
    years: 0,
    categories: 0
  });

  // Animated counter effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({
        books: 1500,
        customers: 25000,
        years: 8,
        categories: 15
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll animation trigger
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const section = Math.floor(scrollPosition / (windowHeight * 0.5));
      setVisibleSection(section);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const AnimatedCounter = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      let startTime = null;
      const animate = (currentTime) => {
        if (startTime === null) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }, [end, duration]);

    return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
  };

  const teamMembers = [
    {
      name: "মোহাম্মদ আবু তৈয়ব",
      role: "প্রতিষ্ঠাতা ও পরিচালক",
      description: "ইসলামিক জ্ঞান প্রচারে নিবেদিত",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "ড. আহমদ হাসান",
      role: "প্রধান সম্পাদক",
      description: "আল-আজহার বিশ্ববিদ্যালয় থেকে স্নাতক",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "ফাতিমা খাতুন",
      role: "গ্রাহক সেবা প্রধান",
      description: "গ্রাহক সন্তুষ্টিতে বিশেষজ্ঞ",
      image: "https://images.unsplash.com/photo-1494790108755-2616c4c2d2f5?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "মুহাম্মদ করিম",
      role: "প্রযুক্তি বিশেষজ্ঞ",
      description: "ডিজিটাল প্ল্যাটফর্ম উন্নয়নে দক্ষ",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "আব্দুল রহমান",
      role: "লজিস্টিক্স ম্যানেজার",
      description: "ডেলিভারি সেবায় ১০ বছরের অভিজ্ঞতা",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "আয়েশা সিদ্দিকা",
      role: "মার্কেটিং বিশেষজ্ঞ",
      description: "ডিজিটাল মার্কেটিংয়ে দক্ষ",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face"
    }
  ];

  const features = [
    {
      icon: BookOpen,
      title: "বিশাল সংগ্রহ",
      description: "১৫০০+ প্রামাণিক ইসলামিক বই",
      color: "from-[#3ab549] to-[#2ea03e]"
    },
    {
      icon: Shield,
      title: "বিশ্বস্ত সেবা",
      description: "১০০% নিরাপদ ও বিশ্বস্ত ডেলিভারি",
      color: "from-[#4ade80] to-[#3ab549]"
    },
    {
      icon: Truck,
      title: "দ্রুত ডেলিভারি",
      description: "সারাদেশে ২৪-৪৮ ঘন্টায় পৌঁছে দেওয়া",
      color: "from-[#22c55e] to-[#16a34a]"
    },
    {
      icon: Users,
      title: "বিশেষজ্ঞ দল",
      description: "ইসলামিক স্কলার ও বিশেষজ্ঞদের তত্ত্বাবধান",
      color: "from-[#16a34a] to-[#15803d]"
    },
    {
      icon: Headphones,
      title: "২৪/৭ সাপোর্ট",
      description: "যেকোনো সময় গ্রাহক সেবা পাবেন",
      color: "from-[#059669] to-[#047857]"
    },
    {
      icon: CreditCard,
      title: "নিরাপদ পেমেন্ট",
      description: "সুরক্ষিত অনলাইন ও ক্যাশ অন ডেলিভারি",
      color: "from-[#0d9488] to-[#0f766e]"
    },
    {
      icon: Gift,
      title: "বিশেষ ছাড়",
      description: "নিয়মিত অফার ও গিফট প্যাকেজিং",
      color: "from-[#dc2626] to-[#b91c1c]"
    },
    {
      icon: RefreshCw,
      title: "সহজ রিটার্ন",
      description: "৭ দিনের মধ্যে সহজ রিটার্ন পলিসি",
      color: "from-[#7c3aed] to-[#6d28d9]"
    }
  ];

  const achievements = [
    { icon: BookMarked, count: 1500, label: "প্রকাশিত বই", suffix: "+" },
    { icon: Users, count: 25000, label: "সন্তুষ্ট গ্রাহক", suffix: "+" },
    { icon: Calendar, count: 8, label: "বছরের অভিজ্ঞতা", suffix: "+" },
    { icon: Star, count: 15, label: "বিশেষ ক্যাটাগরি", suffix: "+" },
    { icon: Award, count: 50, label: "পুরস্কার", suffix: "+" },
    { icon: Globe, count: 64, label: "জেলায় সেবা", suffix: "" }
  ];

  const services = [
    {
      icon: Search,
      title: "উন্নত অনুসন্ধান",
      description: "সহজেই খুঁজে নিন আপনার পছন্দের বই"
    },
    {
      icon: Filter,
      title: "স্মার্ট ফিল্টার",
      description: "লেখক, বিষয় ও দামের ভিত্তিতে ফিল্টার করুন"
    },
    {
      icon: Download,
      title: "ডিজিটাল কপি",
      description: "কিছু বইয়ের পিডিএফ ভার্সন পাবেন"
    },
    {
      icon: Package,
      title: "প্রিমিয়াম প্যাকেজিং",
      description: "বই সুরক্ষিত রাখতে বিশেষ প্যাকেজিং"
    },
    {
      icon: ThumbsUp,
      title: "রিভিউ সিস্টেম",
      description: "অন্যদের মতামত দেখে কিনুন"
    },
    {
      icon: Camera,
      title: "ভার্চুয়াল প্রিভিউ",
      description: "বইয়ের ভেতরের পাতা দেখার সুবিধা"
    }
  ];

  const categories = [
    { name: "তাফসীর", count: 150 },
    { name: "হাদীস", count: 200 },
    { name: "ফিকহ", count: 180 },
    { name: "সীরাত", count: 120 },
    { name: "ইসলামিক ইতিহাস", count: 100 },
    { name: "দুআ ও আমল", count: 90 },
    { name: "আকীদা", count: 85 },
    { name: "ইসলামিক উপন্যাস", count: 75 },
    { name: "শিশুদের বই", count: 250 },
    { name: "নারী ও ইসলাম", count: 60 },
    { name: "যুব সমাজ", count: 55 },
    { name: "পারিবারিক জীবন", count: 45 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Section - Made Smaller */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3ab549] via-[#2ea03e] to-[#16a34a]">
          <div className="absolute inset-0 bg-black/20"></div>
          {/* Floating Elements */}
          <div className="absolute top-16 left-16 w-24 h-24 bg-white/10 rounded-full animate-bounce delay-1000"></div>
          <div className="absolute top-32 right-24 w-16 h-16 bg-white/10 rounded-full animate-bounce delay-2000"></div>
          <div className="absolute bottom-24 left-1/4 w-32 h-32 bg-white/10 rounded-full animate-bounce delay-500"></div>
          <div className="absolute bottom-16 right-16 w-20 h-20 bg-white/10 rounded-full animate-bounce delay-1500"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <div className="mb-6 animate-fade-in-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-4 animate-pulse">
              <BookOpen className="w-10 h-10" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up delay-300">
            ইসলামিক বই স্টোর
          </h1>
          
          <p className="text-lg md:text-xl mb-6 opacity-90 animate-fade-in-up delay-500">
            জ্ঞানের আলোয় আলোকিত করি প্রতিটি হৃদয়
          </p>
          
          <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up delay-700">
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                বিশ্বস্ত সেবা
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                সারাদেশে পৌঁছে দেওয়া
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm">
              <span className="flex items-center">
                <Heart className="w-4 h-4 mr-2" />
                ৮ বছরের অভিজ্ঞতা
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-5 h-8 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/70 rounded-full mt-1 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের লক্ষ্য ও উদ্দেশ্য</h2>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#3ab549]/5 to-[#3ab549]/10 p-6 rounded-2xl border-l-4 border-[#3ab549] hover:shadow-xl transition-all duration-500 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <div className="bg-[#3ab549] p-3 rounded-full mr-4">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">আমাদের লক্ষ্য</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                ইসলামিক জ্ঞান ও শিক্ষার প্রচার ও প্রসারে অবদান রাখা। প্রতিটি মুসলিম পরিবারে 
                প্রামাণিক ও নির্ভরযোগ্য ইসলামিক বই পৌঁছে দেওয়া এবং দ্বীনি জ্ঞান অর্জনে 
                সহায়তা করা আমাদের মূল লক্ষ্য।
              </p>
            </div>

            <div className="bg-gradient-to-br from-[#3ab549]/5 to-[#3ab549]/10 p-6 rounded-2xl border-l-4 border-[#3ab549] hover:shadow-xl transition-all duration-500 transform hover:scale-105">
              <div className="flex items-center mb-4">
                <div className="bg-[#3ab549] p-3 rounded-full mr-4">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">আমাদের দৃষ্টিভঙ্গি</h3>
              </div>
              <p className="text-gray-700 leading-relaxed">
                বাংলাদেশের সবচেয়ে বিশ্বস্ত ও নির্ভরযোগ্য ইসলামিক বইয়ের অনলাইন স্টোর হিসেবে 
                প্রতিষ্ঠিত হওয়া। প্রযুক্তির মাধ্যমে ইসলামিক জ্ঞানের সহজ প্রাপ্যতা নিশ্চিত করা।
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-[#3ab549] to-[#2ea03e] text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'%3E%3C/circle%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               }}>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">আমাদের অর্জনসমূহ</h2>
            <p className="text-lg opacity-90">সংখ্যায় আমাদের সাফল্যের গল্প</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl mb-3 group-hover:bg-white/30 transition-all duration-300 transform group-hover:scale-110">
                  <achievement.icon className="w-8 h-8 mx-auto mb-3" />
                  <div className="text-2xl font-bold mb-1">
                    <AnimatedCounter 
                      end={achievement.count} 
                      suffix={achievement.suffix}
                    />
                  </div>
                  <p className="opacity-90 text-sm">{achievement.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">কেন আমাদের বেছে নেবেন?</h2>
            <p className="text-lg text-gray-600">আমাদের বিশেষত্ব ও সেবার মান</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:scale-105 border-t-4 border-[#3ab549]">
                  <div className={`bg-gradient-to-r ${feature.color} p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4 group-hover:animate-pulse`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#3ab549] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">বইয়ের ক্যাটাগরি</h2>
            <p className="text-lg text-gray-600">আমাদের বিশাল সংগ্রহের বিভিন্ন বিভাগ</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((category, index) => (
              <div key={index} className="bg-gradient-to-br from-[#3ab549]/5 to-[#3ab549]/10 p-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-105 border border-[#3ab549]/20 hover:border-[#3ab549]/40">
                <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-[#3ab549] text-sm font-medium">{category.count} টি বই</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের বিশেষ সেবাসমূহ</h2>
            <p className="text-lg text-gray-600">গ্রাহকদের সুবিধার জন্য অতিরিক্ত সেবা</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
                <div className="bg-[#3ab549] p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-[#2ea03e] transition-colors">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#3ab549] transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের দল</h2>
            <p className="text-lg text-gray-600">অভিজ্ঞ ও নিবেদিতপ্রাণ পেশাদারদের নিয়ে গঠিত আমাদের টিম</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <div key={index} className="group">
                <div className="bg-white p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform group-hover:scale-105 border border-gray-100 group-hover:border-[#3ab549]">
                  <div className="relative mb-4">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-[#3ab549] group-hover:border-[#2ea03e] transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#3ab549] rounded-full p-1 group-hover:animate-bounce">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 text-center group-hover:text-[#3ab549] transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-[#3ab549] font-semibold text-center mb-2 text-sm">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-xs text-center">
                    {member.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-green-50 text-[#3ab549] relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-full h-full" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M50 50c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10zm10-23c-5.5 0-10-4.5-10-10s4.5-10 10-10 10 4.5 10 10-4.5 10-10 10zm0 46c5.5 0 10 4.5 10 10s-4.5 10-10 10-10-4.5-10-10 4.5-10 10-10z'%3E%3C/path%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               }}>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">আমাদের সাথে যোগাযোগ করুন</h2>
            <p className="text-lg opacity-90">আপনার যেকোনো প্রশ্ন বা সহায়তার জন্য আমরা এখানে আছি</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-[#3ab549] p-5 rounded-2xl mb-4 group-hover:bg-[#2ea03e] transition-all duration-300 transform group-hover:scale-110 inline-block">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">ফোন</h3>
              <p className="text-green-300">+8801997980744</p>
              <p className="text-sm text-green-400 mt-1">সকাল ৯টা - রাত ১০টা</p>
            </div>

            <div className="text-center group">
              <div className="bg-[#3ab549] p-5 rounded-2xl mb-4 group-hover:bg-[#2ea03e] transition-all duration-300 transform group-hover:scale-110 inline-block">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">ইমেইল</h3>
              <p className="text-green-300">info@islamicbook.com</p>
              <p className="text-sm text-green-400 mt-1">২৪ ঘন্টা সাপোর্ট</p>
            </div>

            <div className="text-center group">
              <div className="bg-[#3ab549] p-5 rounded-2xl mb-4 group-hover:bg-[#2ea03e] transition-all duration-300 transform group-hover:scale-110 inline-block">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">ঠিকানা</h3>
              <p className="text-green-300">১২৩ ইসলামিক রোড</p>
              <p className="text-green-300">বই মার্কেট, ঢাকা-১০০০</p>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12">
            <button className="bg-[#3ab549] text-white px-6 py-3 rounded-xl hover:bg-[#2ea03e] transition-all duration-300 transform hover:scale-105 shadow-lg inline-flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>এখনই যোগাযোগ করুন</span>
            </button>
          </div>
        </div>
      </section>

      {/* Custom Styles */}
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
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        .delay-300 {
          animation-delay: 300ms;
        }
        
        .delay-500 {
          animation-delay: 500ms;
        }
        
        .delay-700 {
          animation-delay: 700ms;
        }
        
        .delay-1000 {
          animation-delay: 1000ms;
        }
        
        .delay-1500 {
          animation-delay: 1500ms;
        }
        
        .delay-2000 {
          animation-delay: 2000ms;
        }
      `}</style>
    </div>);
};

export default AboutPage