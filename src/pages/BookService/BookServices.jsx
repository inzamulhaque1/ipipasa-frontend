/* eslint-disable no-unused-vars */
import React from 'react';
import { 
  FiTruck, FiRefreshCw, FiRepeat, FiGift, 
  FiShield, FiClock, FiHeadphones, FiShoppingCart,
  FiCheckCircle, FiPackage, FiMail, FiPhone,
  FiMessageSquare, FiHelpCircle, FiArrowRight
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const BookServices = () => {
  const services = [
    {
      id: 1,
      title: "ডেলিভারি সেবা",
      icon: <FiTruck className="w-8 h-8 text-green-600" />,
      description: "আমরা সারা দেশে দ্রুত ও নিরাপদে বই ডেলিভারি প্রদান করি। ঢাকার ভিতরে ২৪-৪৮ ঘন্টায় এবং ঢাকার বাইরে ৩-৫ কর্মদিবসে ডেলিভারি সম্পন্ন হয়।",
      features: [
        "ক্যাশ অন ডেলিভারি (COD) সেবা",
        "ট্র্যাকিং সুবিধা",
        "নিরাপদ প্যাকেজিং",
        "দ্রুত ডেলিভারি"
      ],
      bgColor: "bg-gradient-to-br from-green-50 to-emerald-50"
    },
    {
      id: 2,
      title: "রিটার্ন পলিসি",
      icon: <FiRefreshCw className="w-8 h-8 text-blue-600" />,
      description: "ভুল বই পেলে বা বইয়ের কোন সমস্যা থাকলে ৭ দিনের মধ্যে রিটার্ন করতে পারবেন। আমাদের সহজ রিটার্ন প্রক্রিয়া আপনার কেনাকাটাকে ঝামেলামুক্ত করে তোলে।",
      features: [
        "৭ দিনের রিটার্ন পলিসি",
        "সহজ রিটার্ন প্রক্রিয়া",
        "ফ্রি পিকআপ সার্ভিস",
        "দ্রুত রিফান্ড"
      ],
      bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50"
    },
    {
      id: 3,
      title: "এক্সচেঞ্জ সুবিধা",
      icon: <FiRepeat className="w-8 h-8 text-purple-600" />,
      description: "ভুল বই পেলে বা অন্য কোন সমস্যা থাকলে আমরা সহজ এক্সচেঞ্জ সুবিধা প্রদান করি। আমাদের প্রতিনিধি আপনার বাসায় থেকে বই পরিবর্তন করে দিবেন।",
      features: [
        "৩ দিনের এক্সচেঞ্জ সুবিধা",
        "হোম পিকআপ সার্ভিস",
        "সমস্যা সমাধানের গ্যারান্টি",
        "কোন অতিরিক্ত খরচ নেই"
      ],
      bgColor: "bg-gradient-to-br from-purple-50 to-violet-50"
    },
    {
      id: 4,
      title: "গিফট র‍্যাপিং",
      icon: <FiGift className="w-8 h-8 text-red-600" />,
      description: "প্রিয়জনকে বই উপহার দিতে চান? আমরা বিশেষ গিফট র‍্যাপিং সুবিধা প্রদান করি। আপনার পছন্দ অনুযায়ী আমরা বইগুলো সুন্দরভাবে গিফট র‍্যাপ করে দিব।",
      features: [
        "বিভিন্ন ডিজাইনের র‍্যাপিং",
        "ফ্রি গ্রিটিং কার্ড",
        "ব্যক্তিগত বার্তা সংযোজন",
        "বিশেষ উপহার বাক্স"
      ],
      bgColor: "bg-gradient-to-br from-red-50 to-pink-50"
    }
  ];

  const additionalFeatures = [
    {
      icon: <FiShield className="w-6 h-6 text-green-600" />,
      title: "১০০% সুরক্ষা গ্যারান্টি",
      description: "আমরা আপনার বইগুলো সম্পূর্ণ সুরক্ষিতভাবে প্যাকেজিং করি যাতে কোনরূপ ক্ষতি না হয়।"
    },
    {
      icon: <FiClock className="w-6 h-6 text-blue-600" />,
      title: "২৪/৭ কাস্টমার সাপোর্ট",
      description: "যেকোনো সমস্যায় আমাদের সাথে ২৪ ঘন্টা যোগাযোগ করতে পারেন। আমরা সর্বদা আপনার সেবায় প্রস্তুত।"
    },
    {
      icon: <FiHeadphones className="w-6 h-6 text-purple-600" />,
      title: "বই সম্পর্কে পরামর্শ",
      description: "কোন বই কিনবেন বুঝতে পারছেন না? আমাদের বিশেষজ্ঞ টিম আপনাকে সঠিক বই বাছাইয়ে সাহায্য করবে।"
    }
  ];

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
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const hoverEffect = {
    scale: 1.03,
    transition: { duration: 0.3 }
  };

  const tapEffect = {
    scale: 0.98
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://ipipasa.com/NewFrontAsset/img/pattern.png')] bg-repeat"></div>
        </div>
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 py-16 sm:py-24 sm:px-6 lg:px-8 relative"
        >
          <div className="text-center">
            <motion.h1 
              initial={{ y: -20 }}
              animate={{ y: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              বই সেবা
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-lg md:text-xl max-w-3xl mx-auto"
            >
              আমরা শুধু বই বিক্রি করি না, গড়ে তুলি জ্ঞানের সেতুবন্ধন। আমাদের বিশেষ সেবাগুলো আপনার পড়ার অভিজ্ঞতাকে করবে আরও সুন্দর ও সহজ।
            </motion.p>
          </div>
        </motion.div>
      </div>

      {/* Main Services */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={item}
              whileHover={hoverEffect}
              whileTap={tapEffect}
              className={`${service.bgColor} rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl`}
            >
              <div className="p-6">
                <motion.div 
                  animate={{ 
                    rotate: [0, 5, -5, 0],
                    y: [0, -5, 5, 0]
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    repeatType: "reverse",
                    duration: 4 
                  }}
                  className="flex items-center justify-center w-16 h-16 mx-auto mb-4 rounded-full bg-white shadow-md"
                >
                  {service.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-center mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-center">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <motion.li 
                      key={i} 
                      className="flex items-start"
                      whileHover={{ x: 5 }}
                    >
                      <motion.svg 
                        className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </motion.svg>
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
              <div className="px-6 py-3 bg-white bg-opacity-50 border-t border-gray-100 text-center">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center text-sm font-medium text-green-600 hover:text-green-800 transition-colors"
                >
                  বিস্তারিত জানুন
                  <motion.svg 
                    className="ml-1 w-4 h-4"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </motion.svg>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* How It Works Section */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-3">কিভাবে সেবা নিবেন?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              মাত্র কয়েকটি সহজ ধাপে আপনি আমাদের সেবা নিতে পারবেন
            </p>
          </motion.div>
          
          <div className="relative">
            {/* Animated Timeline bar */}
            <motion.div 
              className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-green-400 to-emerald-500"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            />
            
            <motion.div 
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-10 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-x-8"
            >
              {[
                {
                  step: "১",
                  title: "অর্ডার করুন",
                  description: "আপনার পছন্দের বইটি অর্ডার করুন ও পেমেন্ট সম্পন্ন করুন",
                  icon: <FiShoppingCart className="w-6 h-6" />
                },
                {
                  step: "২",
                  title: "কনফার্মেশন",
                  description: "আমরা আপনার অর্ডার কনফার্ম করে মেইল/SMS এর মাধ্যমে জানিয়ে দিব",
                  icon: <FiCheckCircle className="w-6 h-6" />
                },
                {
                  step: "৩",
                  title: "প্রস্তুতকরণ",
                  description: "বইটি সতর্কতার সাথে প্যাকেজিং করা হবে এবং ডেলিভারির জন্য প্রস্তুত করা হবে",
                  icon: <FiPackage className="w-6 h-6" />
                },
                {
                  step: "৪",
                  title: "ডেলিভারি",
                  description: "আপনার বইটি নিরাপদে আপনার ঠিকানায় পৌঁছে দেওয়া হবে",
                  icon: <FiTruck className="w-6 h-6" />
                }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  variants={item}
                  className="relative lg:text-center group"
                >
                  <div className="flex items-center lg:block">
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className="flex-shrink-0 h-12 w-12 rounded-full bg-green-100 border-2 border-green-300 flex items-center justify-center lg:mx-auto group-hover:bg-green-200 transition-colors duration-300"
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, delay: index * 0.5 }}
                      >
                        {item.icon}
                      </motion.div>
                    </motion.div>
                    <div className="ml-4 lg:ml-0 lg:mt-4">
                      <span className="text-xs font-semibold tracking-wide uppercase text-green-600">ধাপ {item.step}</span>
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

      {/* Additional Features */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-3">আমাদের বিশেষ সুবিধা</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              আমরা শুধু বই বিক্রি করি না, গড়ে তুলি জ্ঞানের সেতুবন্ধন
            </p>
          </motion.div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {additionalFeatures.map((feature, index) => (
              <motion.div 
                key={index} 
                variants={item}
                whileHover={{ 
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center mb-4">
                  <motion.div 
                    className="flex-shrink-0 bg-green-100 p-2 rounded-lg"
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
                  <h3 className="ml-3 text-lg font-medium text-gray-900">{feature.title}</h3>
                </div>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-3">সচরাচর জিজ্ঞাসা</h2>
            <p className="text-lg text-gray-600">
              বই সেবা সম্পর্কে আপনার মনে থাকা সাধারণ প্রশ্নগুলোর উত্তর
            </p>
          </motion.div>
          
          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              {
                question: "ডেলিভারি চার্জ কত?",
                answer: "ঢাকা শহরের ভিতরে ডেলিভারি চার্জ ৬০ টাকা এবং ঢাকার বাইরে ১০০-১৫০ টাকা (অবস্থানভেদে)। ১৫০০ টাকার বেশি অর্ডারে ঢাকার ভিতরে ফ্রি ডেলিভারি।",
                icon: <FiTruck className="w-5 h-5 text-green-500" />
              },
              {
                question: "রিটার্ন করতে কত সময় লাগে?",
                answer: "রিটার্ন অনুরোধ গ্রহণের পর সাধারণত ৩-৫ কর্মদিবসের মধ্যে রিফান্ড প্রক্রিয়া সম্পন্ন হয়। ব্যাংক বা মোবাইল ফাইন্যান্স সার্ভিসের উপর নির্ভর করে সময় কিছুটা কমবেশি হতে পারে।",
                icon: <FiRefreshCw className="w-5 h-5 text-blue-500" />
              },
              {
                question: "গিফট র‍্যাপিং এর জন্য অতিরিক্ত চার্জ আছে কি?",
                answer: "না, গিফট র‍্যাপিং আমাদের একটি ফ্রি সেবা। আপনি চাইলে যেকোনো বই গিফট র‍্যাপ করে নিতে পারবেন কোনো অতিরিক্ত খরচ ছাড়াই।",
                icon: <FiGift className="w-5 h-5 text-red-500" />
              },
              {
                question: "এক্সচেঞ্জের জন্য বইয়ের অবস্থা কেমন হতে হবে?",
                answer: "এক্সচেঞ্জের জন্য বইটি অবশ্যই অপ্রয়োজনীয়ভাবে ব্যবহারের চিহ্ন মুক্ত হতে হবে। বইয়ের কভার ও পৃষ্ঠাগুলো যেন সম্পূর্ণ অক্ষত থাকে সেদিকে খেয়াল রাখুন।",
                icon: <FiRepeat className="w-5 h-5 text-purple-500" />
              }
            ].map((faq, index) => (
              <motion.div 
                key={index} 
                variants={item}
                className="bg-gray-50 rounded-lg overflow-hidden transition-all duration-300 hover:bg-gray-100"
              >
                <details className="group">
                  <summary className="list-none flex justify-between items-center cursor-pointer p-4">
                    <div className="flex items-center">
                      <motion.div 
                        className="mr-3"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 4, delay: index * 0.3 }}
                      >
                        {faq.icon}
                      </motion.div>
                      <h3 className="font-medium text-gray-900">{faq.question}</h3>
                    </div>
                    <motion.svg 
                      className="w-5 h-5 text-gray-500 group-open:rotate-180 transform transition-transform duration-200"
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                      animate={{ y: [0, 3, 0] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </summary>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="px-4 pb-4 text-gray-600"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                </details>
              </motion.div>
            ))}
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <Link 
              to="/contact" 
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 transition-colors duration-300"
            >
              আরও প্রশ্ন আছে?
              <motion.svg 
                className="ml-2 -mr-1 w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </motion.svg>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2 
              className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-4"
              initial={{ y: -20 }}
              whileInView={{ y: 0 }}
              transition={{ type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
            >
              <span className="block">আরও কিছু জানার আছে?</span>
              <span className="block">আমাদের সাথে যোগাযোগ করুন</span>
            </motion.h2>
            <motion.p 
              className="max-w-3xl mx-auto text-lg opacity-90 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.9 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
            >
              আমাদের গ্রাহক সেবা টিম আপনার যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত। ফোন, ইমেইল বা লাইভ চ্যাটের মাধ্যমে আমাদের সাথে যোগাযোগ করুন।
            </motion.p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                to="/contact"
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-green-700 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all duration-300 hover:shadow-lg"
              >
                <FiMessageSquare className="mr-2" />
                যোগাযোগ করুন
              </Link>
              <Link
                to="/faq"
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-700 bg-opacity-60 hover:bg-opacity-70 md:py-4 md:text-lg md:px-10 transition-all duration-300 hover:shadow-lg"
              >
                <FiHelpCircle className="mr-2" />
                আরও জানুন
              </Link>
            </div>
            <motion.div 
              className="mt-8 flex justify-center space-x-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.a 
                href="tel:+880XXXXXXXXXX"
                className="flex items-center text-white hover:text-green-200"
                whileHover={{ scale: 1.1 }}
              >
                <FiPhone className="mr-2" />
                কল করুন
              </motion.a>
              <motion.a 
                href="mailto:info@example.com"
                className="flex items-center text-white hover:text-green-200"
                whileHover={{ scale: 1.1 }}
              >
                <FiMail className="mr-2" />
                ইমেইল করুন
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BookServices;