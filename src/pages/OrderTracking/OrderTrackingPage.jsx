import React, { useState } from 'react';
import { 
  Package,
  Search,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  ChevronRight,
  Home,
  ShoppingBag,
  CreditCard,
  Shield,
  User,
  Phone,
  Mail,
  MessageCircle,
  Calendar
} from 'lucide-react';

const OrderTrackingPage = () => {
  const [orderId, setOrderId] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleTrackOrder = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    
    // Simulate API call
    setTimeout(() => {
      if (orderId.trim() === 'ORD-123456') {
        setTrackingData({
          orderId: 'ORD-123456',
          status: 'shipped',
          customer: 'মোহাম্মদ রফিক',
          date: '১২ জুলাই, ২০২৪',
          amount: '৳১,২৫০',
          items: 3,
          paymentMethod: 'Cash on Delivery',
          shippingAddress: '2 No Gate,Sholosohor, Panchlaish,Chattogram',
          contact: '+৮৮০১৭১২৩৪৫৬৭৮',
          timeline: [
            {
              id: 1,
              status: 'delivered',
              title: 'ডেলিভারি সম্পন্ন',
              description: 'আপনার অর্ডার সফলভাবে ডেলিভারি করা হয়েছে',
              date: '১৫ জুলাই, ২০২৪',
              time: 'সকাল ১১:৩০',
              current: false
            },
            {
              id: 2,
              status: 'shipped',
              title: 'ডেলিভারি প্রক্রিয়াধীন',
              description: 'আপনার অর্ডারটি ডেলিভারি প্রক্রিয়াধীন রয়েছে',
              date: '১৪ জুলাই, ২০২৪',
              time: 'বিকাল ৩:১৫',
              current: true
            },
            {
              id: 3,
              status: 'processed',
              title: 'অর্ডার প্রস্তুত',
              description: 'আপনার অর্ডারটি প্যাকেজিং করা হয়েছে',
              date: '১৩ জুলাই, ২০২৪',
              time: 'সকাল ১০:০০',
              current: false
            },
            {
              id: 4,
              status: 'confirmed',
              title: 'অর্ডার নিশ্চিতকরণ',
              description: 'আপনার অর্ডারটি নিশ্চিত করা হয়েছে',
              date: '১২ জুলাই, ২০২৪',
              time: 'বিকাল ৫:৪৫',
              current: false
            }
          ]
        });
      } else {
        setError('অর্ডার আইডি খুঁজে পাওয়া যায়নি। দয়া করে সঠিক অর্ডার আইডি প্রবেশ করুন।');
      }
      setIsLoading(false);
    }, 1500);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-[#3ab549]/10 text-[#3ab549]';
      case 'processed':
        return 'bg-blue-100 text-blue-800';
      case 'confirmed':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5" />;
      case 'shipped':
        return <Truck className="w-5 h-5" />;
      case 'processed':
        return <Package className="w-5 h-5" />;
      case 'confirmed':
        return <ShoppingBag className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">অর্ডার ট্র্যাকিং</h1>
            <p className="text-lg opacity-90">আপনার অর্ডারের সর্বশেষ অবস্থান জানুন</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 -mt-10">
        {/* Tracking Form */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12">
          <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-6 text-white">
            <h2 className="text-xl font-bold flex items-center">
              <Package className="w-6 h-6 mr-2" />
              আপনার অর্ডার খুঁজুন
            </h2>
            <p className="text-sm opacity-90 mt-1">আপনার অর্ডার আইডি প্রবেশ করুন</p>
          </div>

          <div className="p-6">
            <form onSubmit={handleTrackOrder}>
              <div className="mb-6">
                <label htmlFor="orderId" className="block text-sm font-medium text-gray-700 mb-2">
                  অর্ডার আইডি
                </label>
                <div className="flex">
                  <input
                    type="text"
                    id="orderId"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-l-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#3ab549] focus:border-transparent"
                    placeholder="যেমন: ORD-123456"
                    required
                  />
                  <button 
                    type="submit"
                    className="bg-[#3ab549] text-white px-6 py-3 rounded-r-lg hover:bg-[#2ea03e] transition-colors duration-300 flex items-center disabled:opacity-70"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span>অপেক্ষা করুন...</span>
                    ) : (
                      <>
                        <Search className="w-5 h-5 mr-2" />
                        ট্র্যাক করুন
                      </>
                    )}
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-sm text-red-600">{error}</p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Tracking Results */}
        {trackingData && (
          <div className="space-y-8">
            {/* Order Summary */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-6 text-white">
                <h2 className="text-xl font-bold flex items-center">
                  <ShoppingBag className="w-6 h-6 mr-2" />
                  অর্ডার সারাংশ
                </h2>
              </div>

              <div className="p-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div className="bg-[#3ab549]/10 p-2 rounded-full mr-3">
                      <ShoppingBag className="w-5 h-5 text-[#3ab549]" />
                    </div>
                    <h3 className="font-medium text-gray-700">অর্ডার আইডি</h3>
                  </div>
                  <p className="font-bold text-gray-900">{trackingData.orderId}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div className="bg-[#3ab549]/10 p-2 rounded-full mr-3">
                      <Calendar className="w-5 h-5 text-[#3ab549]" />
                    </div>
                    <h3 className="font-medium text-gray-700">অর্ডার তারিখ</h3>
                  </div>
                  <p className="font-bold text-gray-900">{trackingData.date}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div className="bg-[#3ab549]/10 p-2 rounded-full mr-3">
                      <CreditCard className="w-5 h-5 text-[#3ab549]" />
                    </div>
                    <h3 className="font-medium text-gray-700">মোট Amount</h3>
                  </div>
                  <p className="font-bold text-gray-900">{trackingData.amount}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <div className="bg-[#3ab549]/10 p-2 rounded-full mr-3">
                      <User className="w-5 h-5 text-[#3ab549]" />
                    </div>
                    <h3 className="font-medium text-gray-700">গ্রাহক</h3>
                  </div>
                  <p className="font-bold text-gray-900">{trackingData.customer}</p>
                </div>
              </div>
            </div>

            {/* Order Timeline */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-6 text-white">
                <h2 className="text-xl font-bold flex items-center">
                  <Truck className="w-6 h-6 mr-2" />
                  অর্ডার অবস্থা
                </h2>
              </div>

              <div className="p-6">
                <div className="border-l-2 border-[#3ab549] pl-6 relative space-y-8">
                  {trackingData.timeline.map((item) => (
                    <div key={item.id} className="relative">
                      <div className={`absolute -left-7 top-0 w-5 h-5 rounded-full ${item.current ? 'bg-[#3ab549] border-4 border-white' : 'bg-white border-4 border-[#3ab549]'}`}></div>
                      <div className={`p-4 rounded-lg ${item.current ? 'bg-[#3ab549]/10' : 'bg-gray-50'}`}>
                        <div className="flex justify-between items-start mb-1">
                          <div className="flex items-center">
                            <div className={`p-2 rounded-full mr-3 ${getStatusColor(item.status)}`}>
                              {getStatusIcon(item.status)}
                            </div>
                            <h4 className="font-bold text-gray-900">{item.title}</h4>
                          </div>
                          {item.current && (
                            <span className="text-xs bg-[#3ab549] text-white px-2 py-1 rounded-full">বর্তমান অবস্থা</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 ml-11">{item.description}</p>
                        <p className="text-xs text-gray-500 mt-2 ml-11">{item.date}, {item.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Shipping & Payment Info */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Shipping Address */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-6 text-white">
                  <h2 className="text-xl font-bold flex items-center">
                    <MapPin className="w-6 h-6 mr-2" />
                    ডেলিভারি ঠিকানা
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-2">
                    <p className="font-medium text-gray-900">{trackingData.customer}</p>
                    <p className="text-gray-600">{trackingData.shippingAddress}</p>
                    <p className="text-gray-600 flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      {trackingData.contact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Payment Info */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] p-6 text-white">
                  <h2 className="text-xl font-bold flex items-center">
                    <CreditCard className="w-6 h-6 mr-2" />
                    পেমেন্ট তথ্য
                  </h2>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">পেমেন্ট পদ্ধতি:</span>
                      <span className="font-medium text-gray-900">{trackingData.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">মোট Amount:</span>
                      <span className="font-medium text-gray-900">{trackingData.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">অর্ডার অবস্থা:</span>
                      <span className="font-medium text-[#3ab549]">ডেলিভারি প্রক্রিয়াধীন</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Card */}
            <div className="bg-gradient-to-r from-[#3ab549] to-[#2ea03e] rounded-2xl p-6 text-white">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="text-xl font-bold mb-2">কোনো সাহায্য প্রয়োজন?</h3>
                  <p className="opacity-90">আমাদের গ্রাহক সেবা দল আপনার যেকোনো প্রশ্নের উত্তর দিতে প্রস্তুত</p>
                </div>
                <div className="flex space-x-4">
                  <a href="tel:+8801997980744" className="bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/30 transition-colors flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    কল করুন
                  </a>
                  <a href="mailto:info@ipipasa.com" className="bg-white/20 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-white/30 transition-colors flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    ইমেইল করুন
                  </a>
                  <a href="#" className="bg-white text-[#3ab549] px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    লাইভ চ্যাট
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!trackingData && !isLoading && !error && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden text-center py-12">
            <div className="max-w-md mx-auto px-4">
              <div className="bg-[#3ab549]/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Package className="w-8 h-8 text-[#3ab549]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">আপনার অর্ডার ট্র্যাক করুন</h3>
              <p className="text-gray-600 mb-6">আপনার অর্ডার আইডি প্রবেশ করে আপনার অর্ডারের সর্বশেষ অবস্থান জানুন</p>
              <div className="w-20 h-1 bg-[#3ab549] mx-auto rounded-full mb-8"></div>
              <img 
                src="https://cdn-icons-png.flaticon.com/512/7518/7518748.png" 
                alt="Order Tracking" 
                className="w-48 mx-auto opacity-70"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderTrackingPage;