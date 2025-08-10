/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { 
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Send,
  User,
  ChevronRight,
  CheckCircle,
  Clock,
  Headphones,
  Shield,
  Globe,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 2000);
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6 text-[#3ab549]" />,
      title: "ফোন করুন",
      description: "আমাদের গ্রাহক সেবা দলের সাথে সরাসরি কথা বলুন",
      details: "+8801997980744",
      action: "কল করুন",
      color: "from-blue-100 to-blue-50"
    },
    {
      icon: <Mail className="w-6 h-6 text-[#3ab549]" />,
      title: "ইমেইল করুন",
      description: "আমাদের ইমেইল করুন যেকোনো প্রশ্ন বা সহায়তার জন্য",
      details: "info@ipipasa.com",
      action: "ইমেইল করুন",
      color: "from-purple-100 to-purple-50"
    },
    {
      icon: <MapPin className="w-6 h-6 text-[#3ab549]" />,
      title: "ভিজিট করুন",
      description: "আমাদের অফিসে সরাসরি আসুন",
      details: "2 No Gate,Sholosohor, Panchlaish,Chattogram",
      action: "লোকেশন দেখুন",
      color: "from-green-100 to-green-50"
    }
  ];

  const features = [
    {
      icon: <Headphones className="w-8 h-8 text-[#3ab549]" />,
      title: "২৪/৭ সাপোর্ট",
      description: "আমরা সারাদিন ২৪ ঘন্টা গ্রাহক সেবা প্রদান করি"
    },
    {
      icon: <Shield className="w-8 h-8 text-[#3ab549]" />,
      title: "বিশ্বস্ত সেবা",
      description: "১০০% নির্ভরযোগ্য ও নিরাপদ যোগাযোগ"
    },
    {
      icon: <Clock className="w-8 h-8 text-[#3ab549]" />,
      title: "দ্রুত উত্তর",
      description: "২৪ ঘন্টার মধ্যে আমাদের উত্তর পাবেন"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#3ab549] to-[#2ea03e] text-white overflow-hidden">
        {/* Animated Background Elements */}
        <motion.div 
          className="absolute top-0 left-0 w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.1 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        >
          <div className="absolute top-20 left-20 w-40 h-40 rounded-full bg-white/20 animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-32 h-32 rounded-full bg-white/20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-white/20 animate-pulse delay-1500"></div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="text-center">
            <motion.h1 
              className="text-4xl md:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              আমাদের সাথে যোগাযোগ করুন
            </motion.h1>
            <motion.p 
              className="text-xl opacity-90 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              আপনার যেকোনো প্রশ্ন, মতামত বা সহায়তার জন্য আমরা এখানে আছি
            </motion.p>
            
            <motion.div
              className="flex justify-center mt-8 space-x-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                <Sparkles className="w-4 h-4 mr-2" />
                <span>দ্রুত উত্তর</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                <span>২৪/৭ সাপোর্ট</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">যোগাযোগের মাধ্যম</h2>
            <p className="text-lg text-gray-600">আপনি যেভাবে আমাদের সাথে যোগাযোগ করতে পারেন</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={`bg-gradient-to-br ${method.color} p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4`}>
                  {method.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <p className="font-medium text-gray-900 mb-4 flex items-center">
                  <ChevronRight className="w-4 h-4 text-[#3ab549] mr-2" />
                  {method.details}
                </p>
                <button className="bg-[#3ab549] text-white px-4 py-2 rounded-lg hover:bg-[#2ea03e] transition-colors flex items-center">
                  {method.action}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              className="bg-white p-8 rounded-2xl shadow-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6">আমাদেরকে বার্তা পাঠান</h2>
              
              {submitSuccess && (
                <motion.div
                  className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 flex items-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  <span>আপনার বার্তা সফলভাবে পাঠানো হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।</span>
                </motion.div>
              )}
              
              <form onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    আপনার নাম
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                      placeholder="আপনার পুরো নাম"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    ইমেইল ঠিকানা
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                      placeholder="আপনার ইমেইল ঠিকানা"
                      required
                    />
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    আপনার বার্তা
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                    placeholder="আপনার বার্তা এখানে লিখুন..."
                    required
                  ></textarea>
                </div>
                
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-[#3ab549] text-white px-6 py-3 rounded-lg hover:bg-[#2ea03e] transition-colors flex items-center disabled:opacity-70"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>পাঠানো হচ্ছে...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5 mr-2" />
                        বার্তা পাঠান
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
            
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-8 rounded-2xl text-white">
                <h2 className="text-2xl font-bold mb-4">আমাদের সাথে সরাসরি কথা বলুন</h2>
                <p className="mb-6">আমাদের গ্রাহক সেবা প্রতিনিধিরা আপনার যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত</p>
                <button className="bg-white text-[#3ab549] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  লাইভ চ্যাট শুরু করুন
                </button>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">আমাদের বিশেষত্ব</h3>
                <div className="space-y-6">
                  {features.map((feature, index) => (
                    <motion.div
                      key={index}
                      className="flex items-start"
                      whileHover={{ x: 5 }}
                    >
                      <div className="bg-[#3ab549]/10 p-2 rounded-full mr-4">
                        {feature.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{feature.title}</h4>
                        <p className="text-gray-600">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-4">অফিস সময়</h3>
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-600">শনিবার - বৃহস্পতিবার</span>
                    <span className="font-medium text-gray-900">সকাল ৯টা - রাত ১০টা</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-3">
                    <span className="text-gray-600">শুক্রবার</span>
                    <span className="font-medium text-gray-900">সকাল ২টা - রাত ১০টা</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">জরুরী সেবা</span>
                    <span className="font-medium text-[#3ab549]">২৪/৭ উপলব্ধ</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের অবস্থান</h2>
            <p className="text-lg text-gray-600">আপনি সরাসরি আমাদের অফিসে আসতে পারেন</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>
          
          <motion.div
            className="rounded-2xl overflow-hidden shadow-xl border border-gray-200"
            whileHover={{ scale: 1.01 }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.862833724439!2d90.4075113154316!3d23.75072048458811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b33cffc3fb%3A0x4a826f475fd312af!2sDhaka%201000!5e0!3m2!1sen!2sbd!4v1620000000000!5m2!1sen!2sbd"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Our Location"
            ></iframe>
          </motion.div>
          
          <div className="mt-8 text-center">
            <button className="bg-[#3ab549] text-white px-6 py-3 rounded-lg hover:bg-[#2ea03e] transition-colors flex items-center mx-auto">
              <MapPin className="w-5 h-5 mr-2" />
              লোকেশন নির্দেশনা পান
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;