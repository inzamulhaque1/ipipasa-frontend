/* eslint-disable no-unused-vars */
import React from 'react';
import { 
  FiCalendar, FiMapPin, FiDollarSign, FiUsers,
  FiStar, FiCheckCircle, FiClock, FiShield,
  FiHeart, FiBookOpen, FiHome, FiCoffee
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const HajjUmrahPage = () => {
  // Animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const hoverEffect = {
    scale: 1.03,
    boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
  };

  // Packages data
  const hajjPackages = [
    {
      id: 1,
      title: "প্রিমিয়াম হজ প্যাকেজ",
      duration: "৪০ দিন",
      price: "৳৬,৫০,০০০",
      features: [
        "৫ তারকা হোটেল Accommodation",
        "মদিনায় ১৫ দিন অবস্থান",
        "মাক্কায় ২৫ দিন অবস্থান",
        "প্রশিক্ষিত গাইড সার্ভিস",
        "এসি পরিবহন ব্যবস্থা",
        "মেডিকেল টিম সহযোগিতা"
      ],
      highlight: true
    },
    {
      id: 2,
      title: "স্ট্যান্ডার্ড হজ প্যাকেজ",
      duration: "৩৫ দিন",
      price: "৳৫,২০,০০০",
      features: [
        "৪ তারকা হোটেল Accommodation",
        "মদিনায় ১২ দিন অবস্থান",
        "মাক্কায় ২৩ দিন অবস্থান",
        "অভিজ্ঞ গাইড সার্ভিস",
        "এসি পরিবহন ব্যবস্থা"
      ]
    },
    {
      id: 3,
      title: "ইকোনমি হজ প্যাকেজ",
      duration: "৩০ দিন",
      price: "৳৪,৩০,০০০",
      features: [
        "৩ তারকা হোটেল Accommodation",
        "মদিনায় ১০ দিন অবস্থান",
        "মাক্কায় ২০ দিন অবস্থান",
        "বেসিক গাইড সার্ভিস",
        "সাধারণ পরিবহন ব্যবস্থা"
      ]
    }
  ];

  const umrahPackages = [
    {
      id: 1,
      title: "রমজান উমরা প্যাকেজ",
      duration: "১৫ দিন",
      price: "৳২,৮০,০০০",
      features: [
        "৫ তারকা হোটেল Accommodation",
        "মদিনায় ৫ দিন অবস্থান",
        "মাক্কায় ১০ দিন অবস্থান",
        "ইফতার ও সাহরি ব্যবস্থা",
        "এসি পরিবহন ব্যবস্থা"
      ],
      highlight: true
    },
    {
      id: 2,
      title: "নিয়মিত উমরা প্যাকেজ",
      duration: "১২ দিন",
      price: "৳২,২০,০০০",
      features: [
        "৪ তারকা হোটেল Accommodation",
        "মদিনায় ৪ দিন অবস্থান",
        "মাক্কায় ৮ দিন অবস্থান",
        "এসি পরিবহন ব্যবস্থা"
      ]
    }
  ];

  const ziyaratPackages = [
    {
      id: 1,
      title: "মদিনা জিয়ারত প্যাকেজ",
      duration: "৭ দিন",
      price: "৳১,৫০,০০০",
      features: [
        "রওজা মোবারক জিয়ারত",
        "মসজিদে কুবা পরিদর্শন",
        "জাবালে উহুদ জিয়ারত",
        "৫ তারকা হোটেল Accommodation"
      ]
    },
    {
      id: 2,
      title: "ঐতিহাসিক স্থান জিয়ারত",
      duration: "১০ দিন",
      price: "৳২,০০,০০০",
      features: [
        "মদিনা ও মক্কা জিয়ারত",
        "জাবালে নূর পরিদর্শন",
        "হেরা গুহা জিয়ারত",
        "জান্নাতুল বাকি জিয়ারত",
        "৪ তারকা হোটেল Accommodation"
      ],
      highlight: true
    }
  ];

  const features = [
    {
      icon: <FiShield className="w-8 h-8 text-green-600" />,
      title: "নিরাপদ যাত্রা",
      description: "অভিজ্ঞ গাইড ও নিরাপদ পরিবহন ব্যবস্থা"
    },
    {
      icon: <FiCheckCircle className="w-8 h-8 text-blue-600" />,
      title: "প্রমাণিত সেবা",
      description: "১০+ বছর অভিজ্ঞতা সম্পন্ন কাফেলা"
    },
    {
      icon: <FiHeart className="w-8 h-8 text-red-600" />,
      title: "আত্মীয়তা গড়ে তোলা",
      description: "সহযাত্রীদের সাথে সুসম্পর্ক গঠনের পরিবেশ"
    },
    {
      icon: <FiBookOpen className="w-8 h-8 text-purple-600" />,
      title: "প্রশিক্ষণ সেশন",
      description: "হজ ও উমরাহর নিয়ম-কানুন সম্পর্কে প্রশিক্ষণ"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-700 to-emerald-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519817650390-64a93db51149?q=80&w=1000')] bg-cover bg-center"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 relative text-center">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
          >
            হজ ও উমরাহ কাফেলা
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-lg md:text-xl max-w-3xl mx-auto"
          >
            পবিত্র হজ ও উমরাহ পালনের জন্য আমাদের বিশেষ ব্যবস্থা। অভিজ্ঞ গাইড ও আধুনিক সুবিধা সহকারে স্মরণীয় অভিজ্ঞতা।
          </motion.p>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={item}
              whileHover={hoverEffect}
              className="bg-white p-6 rounded-xl shadow-md text-center"
            >
              <div className="flex justify-center mb-4">
                <motion.div 
                  className="bg-green-50 p-3 rounded-full"
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    scale: [1, 1.05, 1]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    duration: 4,
                    delay: index * 0.3
                  }}
                >
                  {feature.icon}
                </motion.div>
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Hajj Packages */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">হজ প্যাকেজ সমূহ</h2>
            <div className="w-20 h-1 bg-green-600 mx-auto"></div>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {hajjPackages.map((pkg, index) => (
              <motion.div 
                key={pkg.id}
                variants={item}
                whileHover={hoverEffect}
                className={`bg-white rounded-xl shadow-lg overflow-hidden relative ${pkg.highlight ? "border-2 border-green-500" : ""}`}
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{pkg.title}</h3>
                    {pkg.highlight && <FiStar className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <div className="flex items-center text-gray-600 mb-4">
                    <FiCalendar className="mr-2" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-800 font-bold mb-6">
                    <FiDollarSign className="mr-2" />
                    <span className="text-2xl">{pkg.price}</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <motion.li 
                        key={i}
                        className="flex items-start"
                        whileHover={{ x: 5 }}
                      >
                        <FiCheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link 
                    to="/booking" 
                    className="block w-full text-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                  >
                    বুকিং করুন
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Umrah Packages */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">উমরাহ প্যাকেজ সমূহ</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {umrahPackages.map((pkg, index) => (
              <motion.div 
                key={pkg.id}
                variants={item}
                whileHover={hoverEffect}
                className={`bg-white rounded-xl shadow-lg overflow-hidden relative ${pkg.highlight ? "border-2 border-blue-500" : ""}`}
              >

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{pkg.title}</h3>
                    {pkg.highlight && <FiStar className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <div className="flex items-center text-gray-600 mb-4">
                    <FiCalendar className="mr-2" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-800 font-bold mb-6">
                    <FiDollarSign className="mr-2" />
                    <span className="text-2xl">{pkg.price}</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <motion.li 
                        key={i}
                        className="flex items-start"
                        whileHover={{ x: 5 }}
                      >
                        <FiCheckCircle className="w-5 h-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link 
                    to="/booking" 
                    className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                  >
                    বুকিং করুন
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Ziyarat Packages */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">জিয়ারত প্যাকেজ সমূহ</h2>
            <div className="w-20 h-1 bg-purple-600 mx-auto"></div>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {ziyaratPackages.map((pkg, index) => (
              <motion.div 
                key={pkg.id}
                variants={item}
                whileHover={hoverEffect}
                className={`bg-white rounded-xl shadow-lg overflow-hidden relative ${pkg.highlight ? "border-2 border-purple-500" : ""}`}
              >

                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{pkg.title}</h3>
                    {pkg.highlight && <FiStar className="w-5 h-5 text-yellow-500" />}
                  </div>
                  <div className="flex items-center text-gray-600 mb-4">
                    <FiCalendar className="mr-2" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center text-gray-800 font-bold mb-6">
                    <FiDollarSign className="mr-2" />
                    <span className="text-2xl">{pkg.price}</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <motion.li 
                        key={i}
                        className="flex items-start"
                        whileHover={{ x: 5 }}
                      >
                        <FiCheckCircle className="w-5 h-5 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link 
                    to="/booking" 
                    className="block w-full text-center bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-300"
                  >
                    বুকিং করুন
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-2">কিভাবে যুক্ত হবেন?</h2>
            <p className="text-lg text-gray-600">আমাদের কাফেলায় যোগদানের সহজ ধাপসমূহ</p>
          </motion.div>

          <div className="relative">
            {/* Timeline */}
            <div className="hidden lg:block absolute left-8 top-0 h-full w-0.5 bg-gradient-to-b from-green-400 to-emerald-500"></div>
            
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-1"
            >
              {[
                {
                  step: "১",
                  title: "আবেদন করুন",
                  description: "আমাদের ওয়েবসাইট বা অফিস থেকে আবেদন ফর্ম পূরণ করুন",
                  icon: <FiHome className="w-6 h-6" />
                },
                {
                  step: "২",
                  title: "ডকুমেন্ট জমা দিন",
                  description: "পাসপোর্ট ও প্রয়োজনীয় কাগজপত্র জমা দিন",
                  icon: <FiBookOpen className="w-6 h-6" />
                },
                {
                  step: "৩",
                  title: "প্রশিক্ষণ নিন",
                  description: "আমাদের বিশেষ প্রশিক্ষণ সেশনে অংশগ্রহণ করুন",
                  icon: <FiUsers className="w-6 h-6" />
                },
                {
                  step: "৪",
                  title: "যাত্রা করুন",
                  description: "নির্ধারিত তারিখে পবিত্র ভূমির উদ্দেশ্যে যাত্রা করুন",
                  icon: <FiMapPin className="w-6 h-6" />
                }
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  variants={item}
                  className="relative pl-10 lg:pl-0"
                >
                  <div className="flex items-start">
                    <div className="hidden lg:flex absolute left-0 mt-1 -ml-8 w-16 h-16 rounded-full bg-green-100 border-4 border-white items-center justify-center">
                      <span className="text-xl font-bold text-green-800">{item.step}</span>
                    </div>
                    <div className="flex-shrink-0 lg:hidden flex items-center justify-center w-12 h-12 rounded-full bg-green-100 border-2 border-green-300">
                      {item.icon}
                    </div>
                    <div className="ml-4 lg:ml-24">
                      <span className="text-xs font-semibold tracking-wide uppercase text-green-600 lg:hidden">ধাপ {item.step}</span>
                      <h4 className="text-lg font-medium text-gray-900">{item.title}</h4>
                      <p className="mt-1 text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">যাত্রীদের অভিজ্ঞতা</h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">আমাদের কাফেলায় যারা হজ ও উমরাহ করেছেন তাদের মূল্যবান মতামত</p>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                name: "মোহাম্মদ আলী",
                location: "ঢাকা",
                testimonial: "গত বছর এই কাফেলার মাধ্যমে হজ করেছি। সার্বিক ব্যবস্থাপনা ও গাইডের আন্তরিকতা অসাধারণ ছিল। আল্লাহ তাদের উত্তম প্রতিদান দিন।",
                rating: 5,
                date: "২০২৩ হজ"
              },
              {
                name: "আয়েশা বেগম",
                location: "চট্টগ্রাম",
                testimonial: "উমরাহ করার জন্য সবচেয়ে ভালো কাফেলা। হোটেল, পরিবহন ও খাবারের ব্যবস্থা খুব ভালো ছিল। বিশেষ করে মদিনায় আমাদের জন্য বিশেষ ব্যবস্থা ছিল।",
                rating: 4,
                date: "২০২৪ উমরাহ"
              },
              {
                name: "আব্দুর রহমান",
                location: "সিলেট",
                testimonial: "জিয়ারত প্যাকেজটি ছিল অসাধারণ। সব ঐতিহাসিক স্থানগুলো দেখার সুযোগ হয়েছে এবং গাইডের জ্ঞান আমাদের খুব উপকৃত করেছে।",
                rating: 5,
                date: "২০২৩ জিয়ারত"
              }
            ].map((testimonial, index) => (
              <motion.div 
                key={index}
                variants={item}
                className="bg-white bg-opacity-10 p-8 rounded-xl backdrop-blur-sm border border-white border-opacity-20"
              >
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FiStar 
                      key={i} 
                      className={`w-5 h-5 ${i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-green-300"}`} 
                    />
                  ))}
                  <span className="ml-2 text-sm opacity-80">{testimonial.rating}/5</span>
                </div>
                <p className="mb-6 text-lg leading-relaxed text-green-500">"{testimonial.testimonial}"</p>
                <div className="flex items-center">
                  <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mr-4 text-lg font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-medium text-lg text-green-500">{testimonial.name}</h4>
                    <div className="flex flex-wrap gap-2 mt-1">
                      <span className="text-sm opacity-80 text-green-500">{testimonial.location}</span>
                      <span className="text-sm opacity-60">•</span>
                      <span className="text-sm opacity-80 text-green-500">{testimonial.date}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-xl p-8 text-white shadow-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">আমাদের কাফেলায় যোগ দিন</h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">পবিত্র হজ ও উমরাহ পালনের জন্য এখনই রেজিস্ট্রেশন করুন</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/register"
                className="bg-white text-green-700 hover:bg-gray-100 font-bold px-8 py-4 rounded-lg transition-colors duration-300 text-lg"
              >
                রেজিস্ট্রেশন করুন
              </Link>
              <Link
                to="/contact"
                className="bg-green-800 bg-opacity-70 hover:bg-opacity-90 text-white font-bold px-8 py-4 rounded-lg transition-colors duration-300 text-lg"
              >
                যোগাযোগ করুন
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default HajjUmrahPage;