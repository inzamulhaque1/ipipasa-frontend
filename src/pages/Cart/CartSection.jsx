import React, { useState } from 'react';
import { Trash2, Plus, Minus, ShoppingBag, Heart, ArrowRight, Package, Truck, Shield, RefreshCw, Gift, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CartSection = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      title: "তাফসীরে ইবনে কাসীর",
      author: "ইমাম ইবনে কাসীর",
      originalPrice: 1500,
      discountPrice: 1200,
      discount: 20,
      quantity: 2,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "তাফসীর",
    },
    {
      id: 2,
      title: "সহীহ বুখারী শরীফ",
      author: "ইমাম বুখারী (রহ.)",
      originalPrice: 2200,
      discountPrice: 1800,
      discount: 18,
      quantity: 1,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "হাদীস",
    },
    {
      id: 3,
      title: "রিয়াদুস সালেহীন",
      author: "ইমাম নববী (রহ.)",
      originalPrice: 800,
      discountPrice: 650,
      discount: 19,
      quantity: 3,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "আখলাক",
    },
  ]);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      removeItem(id);
      return;
    }
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const applyPromoCode = () => {
    if (promoCode === 'ISLAM10') {
      setAppliedPromo({ code: 'ISLAM10', discount: 10 });
    } else if (promoCode === 'RAMADAN15') {
      setAppliedPromo({ code: 'RAMADAN15', discount: 15 });
    }
    setPromoCode('');
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
  };

  const subtotal = cartItems.reduce((total, item) => total + (item.discountPrice * item.quantity), 0);
  const totalSavings = cartItems.reduce((total, item) => total + ((item.originalPrice - item.discountPrice) * item.quantity), 0);
  const promoDiscount = appliedPromo ? (subtotal * appliedPromo.discount) / 100 : 0;
  const deliveryFee = subtotal > 1000 ? 0 : 60;
  const finalTotal = subtotal - promoDiscount + deliveryFee;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-8 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-12 border border-gray-100">
            <div className="mb-6 sm:mb-8">
              <ShoppingBag size={60} className="text-gray-300 mx-auto mb-4 sm:w-20 sm:h-20" />
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-4">আপনার কার্ট খালি</h2>
              <p className="text-gray-600 text-base sm:text-lg">আপনার পছন্দের ইসলামিক বই কার্টে যোগ করুন</p>
            </div>
            <button className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 sm:px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
              বই কিনতে যান
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative">
            আপনার কার্ট
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-24 h-1 bg-[#3AB549] rounded-full"></div>
          </h1>
          <p className="text-base sm:text-lg text-gray-600">
            {cartItems.length} টি বই নির্বাচিত
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8 space-y-8 lg:space-y-0">
          {/* Cart Items */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-4 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-[#3AB549]/5 to-[#3AB549]/10">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                  <Package className="text-[#3AB549]" size={24} />
                  <span className="sm:inline">নির্বাচিত বই সমূহ</span>
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {cartItems.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="p-4 sm:p-6 hover:bg-gray-50 transition-colors duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      {/* Book Image */}
                      <div className="relative group flex-shrink-0 self-start">
                        <div className="w-20 h-28 sm:w-24 sm:h-32 bg-gradient-to-br from-[#3AB549]/10 to-[#3AB549]/5 rounded-xl p-2">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="absolute -top-2 -right-2">
                          <span className="bg-[#3AB549] text-white text-xs px-2 py-1 rounded-full font-semibold">
                            -{item.discount}%
                          </span>
                        </div>
                      </div>

                      {/* Book Details */}
                      <div className="flex-grow min-w-0">
                        <div className="flex flex-col xl:flex-row xl:justify-between gap-4">
                          <div className="flex-grow min-w-0">
                            <span className="inline-block bg-[#3AB549]/10 text-[#3AB549] px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium mb-2">
                              {item.category}
                            </span>
                            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2 hover:text-[#3AB549] cursor-pointer transition-colors break-words">
                              {item.title}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-600 mb-3 break-words">
                              লেখক: {item.author}
                            </p>
                            
                            {/* Price */}
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4">
                              <span className="text-xl sm:text-2xl font-bold text-[#3AB549]">
                                ৳{item.discountPrice}
                              </span>
                              <span className="text-base sm:text-lg text-gray-500 line-through">
                                ৳{item.originalPrice}
                              </span>
                              <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-xs sm:text-sm font-semibold">
                                ৳{item.originalPrice - item.discountPrice} সাশ্রয়
                              </span>
                            </div>
                          </div>

                          {/* Quantity and Actions - Mobile First Approach */}
                          <div className="w-full sm:w-auto">
                            {/* Mobile Layout - Stack vertically */}
                            <div className="flex flex-col gap-4 sm:hidden">
                              {/* Quantity Controls - Mobile */}
                              <div className="flex items-center justify-center gap-3">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-10 h-10 bg-gray-100 hover:bg-[#3AB549] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                  <Minus size={16} />
                                </button>
                                <span className="w-16 h-10 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center font-bold text-lg">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-10 h-10 bg-gray-100 hover:bg-[#3AB549] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                  <Plus size={16} />
                                </button>
                              </div>

                              {/* Action Buttons and Total - Mobile */}
                              <div className="flex items-center justify-between">
                                <div className="flex gap-2">
                                  <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110">
                                    <Heart size={18} />
                                  </button>
                                  <button
                                    onClick={() => removeItem(item.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                                <div className="text-right">
                                  <p className="text-sm text-gray-500">মোট</p>
                                  <p className="text-xl font-bold text-[#3AB549]">
                                    ৳{item.discountPrice * item.quantity}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Desktop Layout - Original */}
                            <div className="hidden sm:flex sm:flex-col sm:items-end gap-4">
                              {/* Quantity Controls - Desktop */}
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  className="w-10 h-10 bg-gray-100 hover:bg-[#3AB549] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                  <Minus size={16} />
                                </button>
                                <span className="w-16 h-10 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center font-bold text-lg">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  className="w-10 h-10 bg-gray-100 hover:bg-[#3AB549] text-gray-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                                >
                                  <Plus size={16} />
                                </button>
                              </div>

                              {/* Action Buttons - Desktop */}
                              <div className="flex gap-2">
                                <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110">
                                  <Heart size={18} />
                                </button>
                                <button
                                  onClick={() => removeItem(item.id)}
                                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-300 hover:scale-110"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>

                              {/* Total Price - Desktop */}
                              <div className="text-right">
                                <p className="text-sm text-gray-500">মোট</p>
                                <p className="text-xl font-bold text-[#3AB549]">
                                  ৳{item.discountPrice * item.quantity}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Section */}
              <div className="p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-grow">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="প্রমো কোড লিখুন"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-grow px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent text-sm sm:text-base"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center"
                      >
                        <Tag size={16} className="sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {appliedPromo && (
                  <div className="mt-4 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Gift className="text-green-600 flex-shrink-0" size={18} />
                      <span className="text-green-800 font-semibold text-sm sm:text-base">
                        প্রমো কোড "{appliedPromo.code}" প্রয়োগ হয়েছে
                      </span>
                    </div>
                    <button
                      onClick={removePromoCode}
                      className="text-green-600 hover:text-green-800 transition-colors self-end sm:self-auto"
                    >
                      <RefreshCw size={16} className="sm:w-4 sm:h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="p-4 sm:p-6 bg-gradient-to-r from-[#3AB549]/10 to-[#3AB549]/5 border-b border-gray-100">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2 sm:gap-3">
                    <ShoppingBag className="text-[#3AB549]" size={20} />
                    অর্ডার সারাংশ
                  </h3>
                </div>

                <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                  {/* Price Breakdown */}
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                      <span>সাবটোটাল</span>
                      <span>৳{subtotal}</span>
                    </div>
                    
                    {totalSavings > 0 && (
                      <div className="flex justify-between text-green-600 font-semibold text-sm sm:text-base">
                        <span>মোট সাশ্রয়</span>
                        <span>-৳{totalSavings}</span>
                      </div>
                    )}

                    {appliedPromo && (
                      <div className="flex justify-between text-green-600 font-semibold text-sm sm:text-base">
                        <span>প্রমো ছাড় ({appliedPromo.discount}%)</span>
                        <span>-৳{promoDiscount.toFixed(0)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-gray-600 text-sm sm:text-base">
                      <span className="flex items-center gap-2">
                        <Truck size={14} className="sm:w-4 sm:h-4" />
                        ডেলিভারি চার্জ
                      </span>
                      <span>{deliveryFee === 0 ? 'ফ্রি' : `৳${deliveryFee}`}</span>
                    </div>

                    {subtotal > 1000 && (
                      <div className="p-3 bg-green-50 border border-green-200 rounded-xl">
                        <p className="text-green-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
                          <Gift size={14} className="sm:w-4 sm:h-4" />
                          ফ্রি ডেলিভারি পেয়েছেন!
                        </p>
                      </div>
                    )}

                    <div className="border-t border-gray-200 pt-3 sm:pt-4">
                      <div className="flex justify-between text-xl sm:text-2xl font-bold text-gray-800">
                        <span>মোট</span>
                        <span className="text-[#3AB549]">৳{finalTotal.toFixed(0)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <Link to={'/checkout'} >
                  <button className="w-full bg-[#3AB549] hover:bg-[#2d9639] text-white py-3 sm:py-4 px-4 sm:px-6 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group">
                    চেকআউট করুন
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
                  </button></Link>

                  {/* Trust Indicators */}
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
                      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                        <RefreshCw className="text-[#3AB549] flex-shrink-0" size={14} />
                        <span>৭ দিনের রিটার্ন নীতি</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-slide-up {
          animation: slideInUp 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default CartSection;