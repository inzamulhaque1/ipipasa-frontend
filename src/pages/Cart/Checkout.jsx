import React, { useState } from 'react';
import { ArrowLeft, Banknote, Barcode, Truck, Shield, Package, ShoppingBag } from 'lucide-react';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('mobile');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    contact: '',
    upazila: '',
    address: '',
    notes: ''
  });

  // Sample cart data (should be passed from parent or fetched)
  const cartItems = [
    {
      id: 1,
      title: "তাফসীরে ইবনে কাসীর",
      discountPrice: 1200,
      quantity: 2,
    },
    {
      id: 2,
      title: "সহীহ বুখারী শরীফ",
      discountPrice: 1800,
      quantity: 1,
    },
  ];

  const subtotal = cartItems.reduce((total, item) => total + (item.discountPrice * item.quantity), 0);
  const deliveryFee = subtotal > 1000 ? 0 : 60;
  const total = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission and payment processing
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-6 sm:mb-8">
          <button onClick={() => window.history.back()} className="flex items-center text-[#3AB549] hover:text-[#2d9639] transition-colors">
            <ArrowLeft size={20} className="mr-2" />
            কার্টে ফিরে যান
          </button>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8 space-y-8 lg:space-y-0">
          {/* Checkout Form */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Billing Details */}
              <div className="p-4 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-[#3AB549]/5 to-[#3AB549]/10">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                  <ShoppingBag className="text-[#3AB549]" size={24} />
                  বিলিং তথ্য
                </h2>
              </div>

              <div onSubmit={handleSubmit} className="p-4 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div className="sm:col-span-2">
                    <label htmlFor="name" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      নাম *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      ফোন নম্বর *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      ইমেইল ঠিকানা
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      বিকল্প যোগাযোগ
                    </label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      value={formData.contact}
                      onChange={handleInputChange}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="upazila" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      উপজেলা/থানা *
                    </label>
                    <input
                      type="text"
                      id="upazila"
                      name="upazila"
                      value={formData.upazila}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label htmlFor="address" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      সম্পূর্ণ ঠিকানা *
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="notes" className="block text-sm sm:text-base font-medium text-gray-700 mb-1">
                      অতিরিক্ত তথ্য (ঐচ্ছিক)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows="3"
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                      placeholder="ডেলিভারি সম্পর্কিত বিশেষ নির্দেশনা (যদি থাকে)"
                    ></textarea>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="mt-8 sm:mt-10">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">
                    💳 পেমেন্ট অন সেলিভারী 🚚 অথবা অন্য মেথড 📲
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('mobile')}
                      className={`p-3 sm:p-4 border rounded-xl transition-all ${paymentMethod === 'mobile' ? 'border-[#3AB549] bg-[#3AB549]/10' : 'border-gray-300 hover:border-[#3AB549]'}`}
                    >
                      <div className="flex flex-col items-center">
                        <Banknote size={24} className={`mb-2 ${paymentMethod === 'mobile' ? 'text-[#3AB549]' : 'text-gray-500'}`} />
                        <span className={`font-medium ${paymentMethod === 'mobile' ? 'text-[#3AB549]' : 'text-gray-700'}`}>মোবাইল ব্যাংকিং</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-3 sm:p-4 border rounded-xl transition-all ${paymentMethod === 'cod' ? 'border-[#3AB549] bg-[#3AB549]/10' : 'border-gray-300 hover:border-[#3AB549]'}`}
                    >
                      <div className="flex flex-col items-center">
                        <Barcode size={24} className={`mb-2 ${paymentMethod === 'cod' ? 'text-[#3AB549]' : 'text-gray-500'}`} />
                        <span className={`font-medium ${paymentMethod === 'cod' ? 'text-[#3AB549]' : 'text-gray-700'}`}>ক্যাশ অন ডেলিভারি</span>
                      </div>
                    </button>
                  </div>

                  {/* Payment Form based on selected method */}
                  <div className="mt-6 sm:mt-8">
                    {paymentMethod === 'mobile' && (
                      <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200">
                        <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">মোবাইল ব্যাংকিং তথ্য</h4>
                        
                        {/* Mobile Banking Options */}
                        <div className="mb-6">
                          <p className="text-sm text-gray-600 mb-4">💴 কার্ড অন ডেলিভারী 📧 অথবা 📞</p>
                          
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center">
                                  <img src="https://static.vecteezy.com/system/resources/previews/039/340/798/non_2x/bkash-logo-free-vector.jpg" alt="" />
                                </div>
                                <div>
                                  <span className="font-medium">bKash</span>
                                  <p className="text-sm text-gray-600">Send Money</p>
                                </div>
                              </div>
                              <span className="text-xl font-mono">01997980744</span>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                                  <img src="https://freelogopng.com/images/all_img/1679248787Nagad-Logo.png" alt="" />
                                </div>
                                <div>
                                  <span className="font-medium">Nagad</span>
                                  <p className="text-sm text-gray-600">Send Money</p>
                                </div>
                              </div>
                              <span className="text-xl font-mono">01719842717</span>
                            </div>

                            <div className="flex items-center justify-between p-3 bg-white rounded-lg border">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-red-500 rounded flex items-center justify-center">
                                  <img src="https://images.seeklogo.com/logo-png/31/1/dutch-bangla-rocket-logo-png_seeklogo-317692.png" alt="" />
                                </div>
                                <div>
                                  <span className="font-medium">Rocket</span>
                                  <p className="text-sm text-gray-600">Send Money</p>
                                </div>
                              </div>
                              <span className="text-xl font-mono">01997980744</span>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">মোবাইল ব্যাংকিং সেবা</label>
                            <select className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent">
                              <option value="">সেবা নির্বাচন করুন</option>
                              <option value="bKash">bKash</option>
                              <option value="Nagad">Nagad</option>
                              <option value="Rocket">Rocket</option>
                              <option value="Upay">Upay</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">আপনার মোবাইল নম্বর</label>
                            <input
                              type="text"
                              placeholder="01XXXXXXXXX"
                              className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">ট্রানজেকশন আইডি</label>
                            <input
                              type="text"
                              placeholder="Transaction ID"
                              className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent"
                            />
                          </div>
                        </div>

                        <div className="mt-4 text-center">
                          <p className="text-sm text-gray-600 mb-2">👥 যে নেম্বার থেকে টাকা পাঠাবেন এবং ট্রান্সিকশন আইডি</p>
                          <p className="text-sm font-medium text-gray-800">আপনার ট্রানজিকশন নাম্বার জানান বলে</p>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'cod' && (
                      <div className="bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-200">
                        <h4 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">ক্যাশ অন ডেলিভারি</h4>
                        <p className="text-sm sm:text-base text-gray-600 mb-4">
                          পণ্য ডেলিভারির সময় নগদ অর্থ প্রদান করুন। ডেলিভারি চার্জ অতিরিক্ত প্রযোজ্য হতে পারে।
                        </p>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <h5 className="font-medium text-green-800 mb-2">ক্যাশ অন ডেলিভারি সুবিধা:</h5>
                          <ul className="text-sm text-green-700 space-y-1">
                            <li>• পণ্য হাতে পেয়ে টাকা দিন</li>
                            <li>• কোনো অগ্রিম পেমেন্টের প্রয়োজন নেই</li>
                            <li>• নিরাপদ ও বিশ্বস্ত সেবা</li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-8 sm:mt-10">
                  <button
                    type="submit"
                    className="w-full bg-[#3AB549] hover:bg-[#2d9639] text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-4 sm:p-6 bg-gradient-to-r from-[#3AB549]/10 to-[#3AB549]/5 border-b border-gray-100">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                    <Package className="text-[#3AB549]" size={20} />
                    আপনার অর্ডার
                  </h3>
                </div>

                <div className="p-4 sm:p-6">
                  {/* Order Items */}
                  <div className="border-b border-gray-200 pb-4 sm:pb-6 mb-4 sm:mb-6">
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-3 sm:mb-4">পণ্য সমূহ</h4>
                    <div className="space-y-3 sm:space-y-4">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-sm sm:text-base text-gray-600">
                              {item.title} × {item.quantity}
                            </span>
                          </div>
                          <span className="text-sm sm:text-base font-medium text-gray-800">
                            ৳{item.discountPrice * item.quantity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price Summary */}
                  <div className="border-b border-gray-200 pb-4 sm:pb-6 mb-4 sm:mb-6">
                    <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-3 sm:mb-4">মূল্য সারাংশ</h4>
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm sm:text-base text-gray-600">সাবটোটাল</span>
                        <span className="text-sm sm:text-base text-gray-800">৳{subtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm sm:text-base text-gray-600">ডেলিভারি চার্জ</span>
                        <span className="text-sm sm:text-base text-gray-800">{deliveryFee === 0 ? 'ফ্রি' : `৳${deliveryFee}`}</span>
                      </div>
                      {subtotal > 1000 && (
                        <div className="text-xs sm:text-sm text-green-600 bg-green-50 p-2 rounded-lg">
                          আপনি ফ্রি ডেলিভারি পেয়েছেন!
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-base sm:text-lg font-semibold text-gray-800">মোট</span>
                      <span className="text-xl sm:text-2xl font-bold text-[#3AB549]">৳{total}</span>
                    </div>
                  </div>

                  {/* Trust Badges */}
                  <div className="border-t border-gray-200 pt-4 sm:pt-6">
                    <div className="grid grid-cols-1 gap-3 sm:gap-4">
                      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                        <Shield className="text-[#3AB549] flex-shrink-0" size={14} />
                        <span>নিরাপদ পেমেন্ট সিস্টেম</span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                        <Truck className="text-[#3AB549] flex-shrink-0" size={14} />
                        <span>দ্রুত ডেলিভারি সেবা</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;