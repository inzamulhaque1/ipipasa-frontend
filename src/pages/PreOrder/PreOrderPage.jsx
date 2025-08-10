/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { 
  Calendar,
  Clock,
  BookOpen,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Gift,
  Package,
  Shield,
  Star,
  Truck,
  User,
  AlertCircle,
  Phone,
  MessageCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

const PreOrderPage = () => {
  const [expandedBook, setExpandedBook] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    quantity: 1
  });

  const preOrderBooks = [
    {
      id: 1,
      title: "তাফসীর ইবনে কাসীর (সংশোধিত সংস্করণ)",
      author: "ইমাম ইবনে কাসীর",
      cover: "https://static.wixstatic.com/media/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg/v1/fill/w_780,h_975,al_c,q_85/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg",
      expectedDate: "১৫ আগস্ট, ২০২৪",
      price: "৳১,২০০",
      originalPrice: "৳১,৫০০",
      discount: "২০% ছাড়",
      description: "কুরআনের সর্বাধিক প্রসিদ্ধ ও নির্ভরযোগ্য তাফসীর গ্রন্থের নতুন সংস্করণ। সম্পূর্ণ বাংলা অনুবাদ ও ব্যাখ্যাসহ।",
      features: [
        "সম্পূর্ণ বাংলা অনুবাদ",
        "আধুনিক ভাষারীতি",
        "হাদীসের রেফারেন্স সহ",
        "হার্ডকভার সংস্করণ",
        "৫০০+ পৃষ্ঠা"
      ]
    },
    {
      id: 2,
      title: "রিয়াযুস সালেহীন (নতুন সংস্করণ)",
      author: "ইমাম নববী",
      cover: "https://static.wixstatic.com/media/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg/v1/fill/w_780,h_975,al_c,q_85/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg",
      expectedDate: "২৫ আগস্ট, ২০২৪",
      price: "৳৮৫০",
      originalPrice: "৳১,০০০",
      discount: "১৫% ছাড়",
      description: "হাদীসের অন্যতম শ্রেষ্ঠ সংকলন রিয়াযুস সালেহীনের নতুন বাংলা সংস্করণ। দৈনন্দিন জীবনের জন্য প্রয়োজনীয় হাদীস সংগ্রহ।",
      features: [
        "সহজ বাংলা অনুবাদ",
        "অধ্যায়ভিত্তিক বিন্যাস",
        "প্রয়োজনীয় ব্যাখ্যা",
        "পেপারব্যাক সংস্করণ",
        "৩০০+ পৃষ্ঠা"
      ]
    },
    {
      id: 3,
      title: "ফিকহুস সুন্নাহ (৩য় খণ্ড)",
      author: "সাইয়েদ সাবিক",
      cover: "https://static.wixstatic.com/media/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg/v1/fill/w_780,h_975,al_c,q_85/7335d9_63fef91e718042e39e17638f28895deb~mv2.jpeg",
      expectedDate: "৫ সেপ্টেম্বর, ২০২৪",
      price: "৳১,৫০০",
      originalPrice: "৳১,৮০০",
      discount: "১৭% ছাড়",
      description: "সুন্নাহ ভিত্তিক ফিকহের বিখ্যাত গ্রন্থের ৩য় খণ্ড। যাকাত, সিয়াম ও হজ্জ বিষয়ে বিশদ আলোচনা।",
      features: [
        "সরল বাংলা অনুবাদ",
        "প্রমাণিক দলিল সহ",
        "সমসাময়িক প্রয়োগ",
        "হার্ডকভার সংস্করণ",
        "৬০০+ পৃষ্ঠা"
      ]
    }
  ];

  const benefits = [
    {
      icon: <Gift className="w-6 h-6 text-[#3ab549]" />,
      title: "প্রি-অর্ডার ছাড়",
      description: "স্বাভাবিক মূল্যের চেয়ে ১৫-২০% কম দামে পাবেন"
    },
    {
      icon: <Shield className="w-6 h-6 text-[#3ab549]" />,
      title: "প্রথমেই পাবেন",
      description: "বই প্রকাশিত হওয়ার সাথে সাথে আপনার দরজায় পৌঁছে দেওয়া হবে"
    },
    {
      icon: <CreditCard className="w-6 h-6 text-[#3ab549]" />,
      title: "নিরাপদ পেমেন্ট",
      description: "১০০% সুরক্ষিত অনলাইন পেমেন্ট সিস্টেম"
    },
    {
      icon: <Truck className="w-6 h-6 text-[#3ab549]" />,
      title: "বিনামূল্যে ডেলিভারি",
      description: "৫০০৳+ অর্ডারে সারাদেশে বিনামূল্যে ডেলিভারি"
    }
  ];

  const handleBookExpand = (id) => {
    setExpandedBook(expandedBook === id ? null : id);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreOrder = (bookId) => {
    // Handle pre-order logic here
    alert(`প্রি-অর্ডার সফল! ${preOrderBooks.find(b => b.id === bookId).title}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#3ab549] to-[#2ea03e] text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" 
               style={{
                 backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'%3E%3C/circle%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
               }}>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/20 backdrop-blur-sm w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-8 h-8" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">প্রি-অর্ডার করুন</h1>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              এখনই অর্ডার করুন এবং প্রকাশনার সাথে সাথে বইটি হাতে পেয়ে যান
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                <span>আসন্ন বইসমূহ</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                <Gift className="w-4 h-4 mr-2" />
                <span>বিশেষ ছাড়</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full flex items-center">
                <Shield className="w-4 h-4 mr-2" />
                <span>নিরাপদ অর্ডার</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">প্রি-অর্ডারের সুবিধা</h2>
            <p className="text-lg text-gray-600">কেন এখনই প্রি-অর্ডার করবেন?</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#3ab549]/5 to-[#3ab549]/10 p-6 rounded-xl border border-[#3ab549]/20 hover:border-[#3ab549]/40 transition-all"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="bg-[#3ab549]/10 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Order Books Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">প্রি-অর্ডারের জন্য বইসমূহ</h2>
            <p className="text-lg text-gray-600">শীঘ্রই প্রকাশিতব্য বইগুলো এখনই অর্ডার করুন</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="space-y-6">
            {preOrderBooks.map((book) => (
              <motion.div
                key={book.id}
                className="bg-white rounded-xl shadow-md overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="md:flex">
                  <div className="md:w-1/4 p-6 flex justify-center">
                    <img 
                      src={book.cover} 
                      alt={book.title}
                      className="w-40 h-56 object-cover rounded-lg shadow-md"
                    />
                  </div>
                  <div className="md:w-3/4 p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{book.title}</h3>
                        <p className="text-gray-600 mb-3">লেখক: {book.author}</p>
                      </div>
                      <div className="bg-[#3ab549]/10 text-[#3ab549] px-3 py-1 rounded-full text-sm font-medium">
                        {book.discount}
                      </div>
                    </div>

                    <div className="flex items-center mb-4">
                      <div className="flex items-center text-yellow-500 mr-4">
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                      </div>
                      <span className="text-gray-500 text-sm">(৫০+ রিভিউ)</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center text-gray-700">
                        <Calendar className="w-5 h-5 mr-2 text-[#3ab549]" />
                        <span>প্রকাশনার তারিখ: {book.expectedDate}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-2xl font-bold text-[#3ab549]">{book.price}</span>
                        <span className="text-gray-500 line-through ml-2">{book.originalPrice}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4">{book.description}</p>

                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => handleBookExpand(book.id)}
                        className="text-[#3ab549] font-medium flex items-center"
                      >
                        {expandedBook === book.id ? (
                          <>
                            <span>কম দেখান</span>
                            <ChevronDown className="w-5 h-5 ml-1" />
                          </>
                        ) : (
                          <>
                            <span>বিস্তারিত দেখুন</span>
                            <ChevronRight className="w-5 h-5 ml-1" />
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => handlePreOrder(book.id)}
                        className="bg-[#3ab549] text-white px-6 py-2 rounded-lg hover:bg-[#2ea03e] transition-colors flex items-center"
                      >
                        <CheckCircle className="w-5 h-5 mr-2" />
                        প্রি-অর্ডার করুন
                      </button>
                    </div>

                    {expandedBook === book.id && (
                      <motion.div
                        className="mt-6 pt-6 border-t border-gray-100"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <h4 className="font-bold text-gray-900 mb-3">বইয়ের বৈশিষ্ট্য:</h4>
                        <ul className="grid md:grid-cols-2 gap-2 mb-6">
                          {book.features.map((feature, index) => (
                            <li key={index} className="flex items-center">
                              <CheckCircle className="w-4 h-4 text-[#3ab549] mr-2" />
                              <span className="text-gray-600">{feature}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
                          <div className="flex">
                            <div className="flex-shrink-0">
                              <AlertCircle className="h-5 w-5 text-yellow-400" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm text-yellow-700">
                                এই বইটি এখনও প্রকাশিত হয়নি। প্রি-অর্ডার করলে প্রকাশনার সাথে সাথে বইটি আপনার ঠিকানায় পৌঁছে দেওয়া হবে।
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-lg">
                          <h4 className="font-bold text-gray-900 mb-4">প্রি-অর্ডার ফর্ম</h4>
                          <div className="grid md:grid-cols-2 gap-4 mb-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">আপনার নাম</label>
                              <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                                placeholder="আপনার পুরো নাম"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">ফোন নম্বর</label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                                placeholder="০১XXXXXXXX"
                                required
                              />
                            </div>
                          </div>
                          <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">ঠিকানা</label>
                            <textarea
                              name="address"
                              rows="3"
                              value={formData.address}
                              onChange={handleInputChange}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                              placeholder="বিস্তারিত ঠিকানা"
                              required
                            ></textarea>
                          </div>
                          <div className="flex justify-between items-center">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">পরিমাণ</label>
                              <select
                                name="quantity"
                                value={formData.quantity}
                                onChange={handleInputChange}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                              >
                                {[1, 2, 3, 4, 5].map(num => (
                                  <option key={num} value={num}>{num} কপি</option>
                                ))}
                              </select>
                            </div>
                            <button
                              type="button"
                              onClick={() => handlePreOrder(book.id)}
                              className="bg-[#3ab549] text-white px-6 py-2 rounded-lg hover:bg-[#2ea03e] transition-colors flex items-center"
                            >
                              <CheckCircle className="w-5 h-5 mr-2" />
                              প্রি-অর্ডার নিশ্চিত করুন
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">প্রি-অর্ডার সম্পর্কে সাধারণ প্রশ্ন</h2>
            <p className="text-lg text-gray-600">আপনার প্রশ্নের উত্তর খুঁজুন</p>
            <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                question: "প্রি-অর্ডার কি?",
                answer: "প্রি-অর্ডার হলো এখনই এমন বই অর্ডার করা যা এখনও প্রকাশিত হয়নি। বইটি প্রকাশিত হওয়ার সাথে সাথে আমরা আপনার অর্ডারটি ডেলিভারি করব।"
              },
              {
                question: "প্রি-অর্ডার করলে কি ছাড় পাবো?",
                answer: "হ্যাঁ, আমাদের সকল প্রি-অর্ডার বইয়ে স্বাভাবিক মূল্যের চেয়ে ১৫-২০% ছাড় দেওয়া হয়। বই প্রকাশিত হওয়ার পর এই ছাড় আর পাওয়া যাবে না।"
              },
              {
                question: "প্রি-অর্ডার ক্যানসেল করতে পারবো কি?",
                answer: "হ্যাঁ, বই প্রকাশিত হওয়ার আগে যেকোনো সময় আপনি আপনার প্রি-অর্ডার ক্যানসেল করতে পারবেন। তবে বই প্রকাশিত হওয়ার পর সাধারণ রিটার্ন পলিসি প্রযোজ্য হবে।"
              },
              {
                question: "ডেলিভারি সময় কত লাগবে?",
                answer: "বইটি প্রকাশিত হওয়ার পর ২৪-৪৮ ঘন্টার মধ্যে ঢাকায় এবং ৩-৫ কর্মদিবসের মধ্যে অন্যান্য জেলায় ডেলিভারি করা হবে।"
              },
              {
                question: "পেমেন্টের পদ্ধতি কী কী?",
                answer: "আপনি bKash, Nagad, Rocket, কার্ড পেমেন্ট বা ক্যাশ অন ডেলিভারি মাধ্যমে পেমেন্ট করতে পারবেন।"
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                className="border border-gray-200 rounded-lg overflow-hidden"
                whileHover={{ scale: 1.01 }}
              >
                <div className="bg-gray-50 p-4 flex justify-between items-center cursor-pointer">
                  <h3 className="font-medium text-gray-900">{faq.question}</h3>
                  <ChevronDown className="w-5 h-5 text-[#3ab549]" />
                </div>
                <div className="p-4 text-gray-600">
                  <p>{faq.answer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#3ab549] to-[#2ea03e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">আরো প্রশ্ন আছে?</h2>
            <p className="text-xl max-w-2xl mx-auto mb-8">
              আমাদের গ্রাহক সেবা দল আপনার যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-[#3ab549] px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center">
                <Phone className="w-5 h-5 mr-2" />
                কল করুন
              </button>
              <button className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-lg hover:bg-white/30 transition-colors flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                লাইভ চ্যাট
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PreOrderPage;