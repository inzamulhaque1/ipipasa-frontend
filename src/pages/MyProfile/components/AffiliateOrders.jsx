/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaSearch, 
  FaFilter, 
  FaTimes, 
  FaChevronDown, 
  FaChevronUp,
  FaMoneyBillWave,
  FaShippingFast,
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaChartLine,
  FaPercentage,
  FaUserTie,
  FaBoxOpen
} from 'react-icons/fa';
import { GiTakeMyMoney } from 'react-icons/gi';

const AffiliateOrders = () => {
  // Sample affiliate orders data
  const allOrders = [
    {
      id: '#AFF-1001',
      customer: 'আব্দুল্লাহ আল মামুন',
      product: 'সহীহ বুখারী শরীফ (সেট)',
      date: '২০২৩-১১-১৫',
      amount: 1200,
      commission: 180,
      status: 'completed',
      payment: 'paid',
      affiliate: 'শাহরিয়ার কবির'
    },
    {
      id: '#AFF-1002',
      customer: 'মুহাম্মদ ইব্রাহিম',
      product: 'রিয়াযুস সালেহীন',
      date: '২০২৩-১১-১৬',
      amount: 450,
      commission: 67.5,
      status: 'shipped',
      payment: 'pending',
      affiliate: 'আনিসুর রহমান'
    },
    {
      id: '#AFF-1003',
      customer: 'আয়েশা সিদ্দিকা',
      product: 'ফিকহুস সুন্নাহ (৩ খণ্ড)',
      date: '২০২৩-১১-১৭',
      amount: 950,
      commission: 142.5,
      status: 'processing',
      payment: 'pending',
      affiliate: 'ফারহানা ইসলাম'
    },
    {
      id: '#AFF-1004',
      customer: 'খালিদ হাসান',
      product: 'তাফসীর ইবনে কাসীর',
      date: '২০২৩-১১-১৮',
      amount: 1500,
      commission: 225,
      status: 'completed',
      payment: 'paid',
      affiliate: 'রিফাত আহমেদ'
    },
    {
      id: '#AFF-1005',
      customer: 'ফাতিমা জাহরা',
      product: 'নূরুল ইক্বতিবাস',
      date: '২০২৩-১১-১৯',
      amount: 600,
      commission: 90,
      status: 'cancelled',
      payment: 'failed',
      affiliate: 'তানভীর হোসেন'
    },
    {
      id: '#AFF-1006',
      customer: 'উসমান বিন আব্দুল আজিজ',
      product: 'আল আদাবুল মুফরাদ',
      date: '২০২৩-১১-২০',
      amount: 350,
      commission: 52.5,
      status: 'completed',
      payment: 'paid',
      affiliate: 'নাজমুল হক'
    },
    {
      id: '#AFF-1007',
      customer: 'জুবায়ের আহমেদ',
      product: 'হিসনুল মুসলিম',
      date: '২০২৩-১১-২১',
      amount: 250,
      commission: 37.5,
      status: 'shipped',
      payment: 'pending',
      affiliate: 'সাদিয়া ইসলাম'
    },
    {
      id: '#AFF-1008',
      customer: 'আসমা বিনতে আবু বকর',
      product: 'মুসলিম বোনদের গাইড',
      date: '২০২৩-১১-২২',
      amount: 300,
      commission: 45,
      status: 'processing',
      payment: 'pending',
      affiliate: 'ইমরান মাহমুদ'
    }
  ];

  // Status options
  const statusOptions = ['সকল', 'প্রসেসিং', 'শিপড', 'সম্পূর্ণ', 'বাতিল'];
  const paymentOptions = ['সকল', 'পেইড', 'পেন্ডিং', 'ফেইলড'];

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: 'সকল',
    payment: 'সকল',
    sortBy: 'newest'
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filteredOrders, setFilteredOrders] = useState(allOrders);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 6;

  // Filter and sort orders
  useEffect(() => {
    const filtered = allOrders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.affiliate.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filters.status === 'সকল' || 
        (filters.status === 'প্রসেসিং' && order.status === 'processing') ||
        (filters.status === 'শিপড' && order.status === 'shipped') ||
        (filters.status === 'সম্পূর্ণ' && order.status === 'completed') ||
        (filters.status === 'বাতিল' && order.status === 'cancelled');
      
      const matchesPayment = filters.payment === 'সকল' || 
        (filters.payment === 'পেইড' && order.payment === 'paid') ||
        (filters.payment === 'পেন্ডিং' && order.payment === 'pending') ||
        (filters.payment === 'ফেইলড' && order.payment === 'failed');
      
      return matchesSearch && matchesStatus && matchesPayment;
    });

    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.date.split('-').reverse().join('-'));
      const dateB = new Date(b.date.split('-').reverse().join('-'));
      return filters.sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredOrders(sorted);
    setCurrentPage(1);
  }, [searchTerm, filters]);

  // Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setFilters({
      status: 'সকল',
      payment: 'সকল',
      sortBy: 'newest'
    });
    setSearchTerm("");
  };

  // Get status icon and color
  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed':
        return { icon: <FaCheckCircle className="text-green-500" />, color: 'bg-green-100 text-green-800' };
      case 'shipped':
        return { icon: <FaShippingFast className="text-blue-500" />, color: 'bg-blue-100 text-blue-800' };
      case 'processing':
        return { icon: <FaClock className="text-yellow-500" />, color: 'bg-yellow-100 text-yellow-800' };
      case 'cancelled':
        return { icon: <FaExclamationTriangle className="text-red-500" />, color: 'bg-red-100 text-red-800' };
      default:
        return { icon: <FaClock className="text-gray-500" />, color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Get payment icon and color
  const getPaymentIcon = (payment) => {
    switch(payment) {
      case 'paid':
        return { icon: <FaMoneyBillWave className="text-green-500" />, color: 'bg-green-100 text-green-800' };
      case 'pending':
        return { icon: <GiTakeMyMoney className="text-yellow-500" />, color: 'bg-yellow-100 text-yellow-800' };
      case 'failed':
        return { icon: <FaTimes className="text-red-500" />, color: 'bg-red-100 text-red-800' };
      default:
        return { icon: <FaMoneyBillWave className="text-gray-500" />, color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Stats cards data
  const stats = [
    { title: "মোট অর্ডার", value: allOrders.length, icon: <FaBoxOpen className="text-3xl text-[#3AB549]" />, change: "+12%", trend: "up" },
    { title: "মোট বিক্রয়", value: "৳" + allOrders.reduce((sum, order) => sum + order.amount, 0), icon: <FaChartLine className="text-3xl text-[#3AB549]" />, change: "+18%", trend: "up" },
    { title: "মোট কমিশন", value: "৳" + allOrders.reduce((sum, order) => sum + order.commission, 0), icon: <FaPercentage className="text-3xl text-[#3AB549]" />, change: "+15%", trend: "up" },
    { title: "সক্রিয় এফিলিয়েট", value: new Set(allOrders.map(order => order.affiliate)).size, icon: <FaUserTie className="text-3xl text-[#3AB549]" />, change: "+5%", trend: "up" }
  ];

  return (
    <div className="bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef] min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#3AB549] to-[#2d9639] py-20 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/islamic-pattern.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            এফিলিয়েট <span className="text-white">অর্ডার ম্যানেজমেন্ট</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            আপনার এফিলিয়েট প্রোগ্রামের সকল অর্ডার ট্র্যাক এবং ম্যানেজ করুন
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-md p-6 flex items-center"
            >
              <div className="p-3 rounded-full bg-[#3AB549]/10 mr-4">
                {stat.icon}
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500">{stat.title}</h3>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className={`text-sm ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.change} গত মাস থেকে
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 sticky top-0 z-10">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-[#3AB549]" />
              </div>
              <input
                type="text"
                placeholder="অর্ডার আইডি, গ্রাহক বা পণ্য খুঁজুন..."
                className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3AB549] focus:border-[#3AB549] outline-none transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <FaTimes className="text-gray-400 hover:text-[#3AB549]" />
                </button>
              )}
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-3 rounded-lg transition-colors"
            >
              <FaFilter /> 
              {isFilterOpen ? 'ফিল্টার বন্ধ করুন' : 'ফিল্টার অপশন'}
              {isFilterOpen ? <FaChevronUp /> : <FaChevronDown />}
            </button>
          </div>

          {/* Advanced Filters Panel */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Status Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">অর্ডার স্ট্যাটাস</label>
                    <select
                      value={filters.status}
                      onChange={(e) => setFilters({...filters, status: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[#3AB549] focus:border-[#3AB549]"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>

                  {/* Payment Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">পেমেন্ট স্ট্যাটাস</label>
                    <select
                      value={filters.payment}
                      onChange={(e) => setFilters({...filters, payment: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[#3AB549] focus:border-[#3AB549]"
                    >
                      {paymentOptions.map((payment) => (
                        <option key={payment} value={payment}>{payment}</option>
                      ))}
                    </select>
                  </div>

                  {/* Sort Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">সাজান</label>
                    <select
                      value={filters.sortBy}
                      onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[#3AB549] focus:border-[#3AB549]"
                    >
                      <option value="newest">নতুন থেকে পুরাতন</option>
                      <option value="oldest">পুরাতন থেকে নতুন</option>
                    </select>
                  </div>
                </div>

                {/* Reset Filters */}
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={resetFilters}
                    className="text-[#3AB549] hover:underline flex items-center gap-1"
                  >
                    <FaTimes /> সব ফিল্টার রিসেট করুন
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Results Summary */}
        <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800">
              {filteredOrders.length} টি অর্ডার পাওয়া গেছে
            </h3>
            {(filters.status !== 'সকল' || filters.payment !== 'সকল') && (
              <p className="text-gray-600 text-sm">
                ফিল্টার: 
                {filters.status !== 'সকল' && <span className="font-medium ml-1">{filters.status}</span>}
                {filters.payment !== 'সকল' && <span className="font-medium ml-1">{filters.payment}</span>}
              </p>
            )}
          </div>
        </div>

        {/* Orders Table */}
        {filteredOrders.length > 0 ? (
          <>
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">অর্ডার আইডি</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">গ্রাহক</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পণ্য</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">তারিখ</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">স্ট্যাটাস</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পেমেন্ট</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পরিমাণ</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">কমিশন</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">এফিলিয়েট</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentOrders.map((order) => (
                      <motion.tr
                        key={order.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ backgroundColor: 'rgba(58, 181, 73, 0.05)' }}
                        className="hover:bg-[#3AB549]/5 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.customer}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.product}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`flex items-center ${getStatusIcon(order.status).color} px-3 py-1 rounded-full text-xs font-medium w-fit`}>
                            {getStatusIcon(order.status).icon}
                            <span className="ml-1">
                              {order.status === 'completed' && 'সম্পূর্ণ'}
                              {order.status === 'shipped' && 'শিপড'}
                              {order.status === 'processing' && 'প্রসেসিং'}
                              {order.status === 'cancelled' && 'বাতিল'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`flex items-center ${getPaymentIcon(order.payment).color} px-3 py-1 rounded-full text-xs font-medium w-fit`}>
                            {getPaymentIcon(order.payment).icon}
                            <span className="ml-1">
                              {order.payment === 'paid' && 'পেইড'}
                              {order.payment === 'pending' && 'পেন্ডিং'}
                              {order.payment === 'failed' && 'ফেইলড'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">৳{order.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-[#3AB549]">৳{order.commission}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.affiliate}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-6">
              <nav className="flex items-center gap-1">
                <button 
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  <FaChevronDown className="rotate-90" /> পূর্বের
                </button>
                
                {/* First Page */}
                {currentPage > 2 && (
                  <button
                    onClick={() => paginate(1)}
                    className={`px-4 py-2 rounded-lg border ${currentPage === 1 ? 'bg-[#3AB549] text-white border-[#3AB549]' : 'border-gray-300 text-gray-700 hover:bg-[#3AB549]/10'}`}
                  >
                    1
                  </button>
                )}

                {/* Ellipsis */}
                {currentPage > 3 && (
                  <span className="px-2">...</span>
                )}

                {/* Current Page and neighbors */}
                {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
                  let pageNum;
                  if (currentPage === 1) {
                    pageNum = i + 1;
                  } else if (currentPage === totalPages) {
                    pageNum = totalPages - 2 + i;
                  } else {
                    pageNum = currentPage - 1 + i;
                  }

                  if (pageNum < 1 || pageNum > totalPages) return null;

                  return (
                    <button
                      key={pageNum}
                      onClick={() => paginate(pageNum)}
                      className={`px-4 py-2 rounded-lg ${currentPage === pageNum ? 'bg-[#3AB549] text-white border-[#3AB549]' : 'border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10'}`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                {/* Ellipsis */}
                {currentPage < totalPages - 2 && (
                  <span className="px-2">...</span>
                )}

                {/* Last Page */}
                {currentPage < totalPages - 1 && totalPages > 1 && (
                  <button
                    onClick={() => paginate(totalPages)}
                    className={`px-4 py-2 rounded-lg border ${currentPage === totalPages ? 'bg-[#3AB549] text-white border-[#3AB549]' : 'border-gray-300 text-gray-700 hover:bg-[#3AB549]/10'}`}
                  >
                    {totalPages}
                  </button>
                )}

                <button 
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                >
                  পরের <FaChevronDown className="-rotate-90" />
                </button>
              </nav>
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto bg-[#3AB549]/10 rounded-full flex items-center justify-center mb-4">
                <FaSearch className="text-[#3AB549] text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">কোন অর্ডার পাওয়া যায়নি</h3>
              <p className="text-gray-600 mb-4">আপনার ফিল্টারের সাথে মিলে যায় এমন কোন অর্ডার পাওয়া যায়নি</p>
              <button
                onClick={resetFilters}
                className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-2 rounded-lg font-medium"
              >
                সব ফিল্টার সরান
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-[#3AB549] to-[#2d9639] py-16 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">আপনার এফিলিয়েট মার্কেটিং বৃদ্ধি করুন</h2>
          <p className="text-xl mb-8 opacity-90">
            আমাদের বিশেষ টুলস এবং রিপোর্ট ব্যবহার করে আপনার এফিলিয়েট প্রোগ্রামের পারফরমেন্স মনিটর করুন
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-[#3AB549] px-8 py-3 rounded-lg font-bold text-lg shadow-lg transition-colors">
              এফিলিয়েট ড্যাশবোর্ড
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
              রিপোর্ট ডাউনলোড
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AffiliateOrders;