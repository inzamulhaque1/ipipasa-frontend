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
  FaCheckCircle,
  FaClock,
  FaExclamationTriangle,
  FaChartLine,
  FaFileInvoiceDollar,
  FaWallet,
  FaRegCreditCard,
  FaMoneyCheckAlt
} from 'react-icons/fa';
import { GiPayMoney, GiReceiveMoney } from 'react-icons/gi';

const PaymentHistory = () => {
  // Sample payment history data
  const allPayments = [
    {
      id: '#PAY-2023-1001',
      affiliate: 'শাহরিয়ার কবির',
      date: '২০২৩-১১-০৫',
      amount: 3250,
      method: 'বিকাশ',
      transactionId: '7X9K2M4N6P',
      status: 'completed',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1002',
      affiliate: 'আনিসুর রহমান',
      date: '২০২৩-১১-১০',
      amount: 1825,
      method: 'নগদ',
      transactionId: 'N/A',
      status: 'completed',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1003',
      affiliate: 'ফারহানা ইসলাম',
      date: '২০২৩-১১-১২',
      amount: 2750,
      method: 'রকেট',
      transactionId: 'RKT12345678',
      status: 'processing',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1004',
      affiliate: 'রিফাত আহমেদ',
      date: '২০২৩-১১-১৫',
      amount: 4200,
      method: 'ব্যাংক ট্রান্সফার',
      transactionId: 'BNK987654321',
      status: 'failed',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1005',
      affiliate: 'তানভীর হোসেন',
      date: '২০২৩-১১-১৮',
      amount: 1500,
      method: 'বিকাশ',
      transactionId: '7X1K3M5N7P',
      status: 'completed',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1006',
      affiliate: 'নাজমুল হক',
      date: '২০২৩-১১-২০',
      amount: 3200,
      method: 'নগদ',
      transactionId: 'N/A',
      status: 'completed',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1007',
      affiliate: 'সাদিয়া ইসলাম',
      date: '২০২৩-১১-২২',
      amount: 1850,
      method: 'রকেট',
      transactionId: 'RKT87654321',
      status: 'processing',
      type: 'payout'
    },
    {
      id: '#PAY-2023-1008',
      affiliate: 'ইমরান মাহমুদ',
      date: '২০২৩-১১-২৫',
      amount: 2750,
      method: 'ব্যাংক ট্রান্সফার',
      transactionId: 'BNK123456789',
      status: 'completed',
      type: 'payout'
    }
  ];

  // Status options
  const statusOptions = ['সকল', 'সম্পূর্ণ', 'প্রসেসিং', 'ফেইলড'];
  const methodOptions = ['সকল', 'বিকাশ', 'রকেট', 'নগদ', 'ব্যাংক ট্রান্সফার'];
  const typeOptions = ['সকল', 'পেমেন্ট', 'রিফান্ড'];

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: 'সকল',
    method: 'সকল',
    type: 'সকল',
    sortBy: 'newest'
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filteredPayments, setFilteredPayments] = useState(allPayments);
  const [currentPage, setCurrentPage] = useState(1);
  const paymentsPerPage = 6;

  // Filter and sort payments
  useEffect(() => {
    const filtered = allPayments.filter(payment => {
      const matchesSearch = 
        payment.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.affiliate.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = filters.status === 'সকল' || 
        (filters.status === 'সম্পূর্ণ' && payment.status === 'completed') ||
        (filters.status === 'প্রসেসিং' && payment.status === 'processing') ||
        (filters.status === 'ফেইলড' && payment.status === 'failed');
      
      const matchesMethod = filters.method === 'সকল' || 
        payment.method === filters.method;
      
      const matchesType = filters.type === 'সকল' || 
        (filters.type === 'পেমেন্ট' && payment.type === 'payout') ||
        (filters.type === 'রিফান্ড' && payment.type === 'refund');
      
      return matchesSearch && matchesStatus && matchesMethod && matchesType;
    });

    const sorted = [...filtered].sort((a, b) => {
      const dateA = new Date(a.date.split('-').reverse().join('-'));
      const dateB = new Date(b.date.split('-').reverse().join('-'));
      return filters.sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredPayments(sorted);
    setCurrentPage(1);
  }, [searchTerm, filters]);

  // Pagination
  const indexOfLastPayment = currentPage * paymentsPerPage;
  const indexOfFirstPayment = indexOfLastPayment - paymentsPerPage;
  const currentPayments = filteredPayments.slice(indexOfFirstPayment, indexOfLastPayment);
  const totalPages = Math.ceil(filteredPayments.length / paymentsPerPage);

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
      method: 'সকল',
      type: 'সকল',
      sortBy: 'newest'
    });
    setSearchTerm("");
  };

  // Get status icon and color
  const getStatusIcon = (status) => {
    switch(status) {
      case 'completed':
        return { icon: <FaCheckCircle className="text-green-500" />, color: 'bg-green-100 text-green-800' };
      case 'processing':
        return { icon: <FaClock className="text-yellow-500" />, color: 'bg-yellow-100 text-yellow-800' };
      case 'failed':
        return { icon: <FaExclamationTriangle className="text-red-500" />, color: 'bg-red-100 text-red-800' };
      default:
        return { icon: <FaClock className="text-gray-500" />, color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Get payment method icon
  const getMethodIcon = (method) => {
    switch(method) {
      case 'বিকাশ':
        return <FaWallet className="text-[#3AB549]" />;
      case 'রকেট':
        return <FaRegCreditCard className="text-[#3AB549]" />;
      case 'নগদ':
        return <FaMoneyBillWave className="text-[#3AB549]" />;
      case 'ব্যাংক ট্রান্সফার':
        return <FaMoneyCheckAlt className="text-[#3AB549]" />;
      default:
        return <FaFileInvoiceDollar className="text-[#3AB549]" />;
    }
  };

  // Get type icon and color
  const getTypeIcon = (type) => {
    switch(type) {
      case 'payout':
        return { icon: <GiPayMoney className="text-blue-500" />, color: 'bg-blue-100 text-blue-800' };
      case 'refund':
        return { icon: <GiReceiveMoney className="text-purple-500" />, color: 'bg-purple-100 text-purple-800' };
      default:
        return { icon: <FaFileInvoiceDollar className="text-gray-500" />, color: 'bg-gray-100 text-gray-800' };
    }
  };

  // Stats cards data
  const stats = [
    { 
      title: "মোট পেমেন্ট", 
      value: "৳" + allPayments.reduce((sum, payment) => sum + payment.amount, 0), 
      icon: <FaFileInvoiceDollar className="text-3xl text-[#3AB549]" />, 
      change: "+22%", 
      trend: "up" 
    },
    { 
      title: "সফল পেমেন্ট", 
      value: "৳" + allPayments
        .filter(p => p.status === 'completed')
        .reduce((sum, payment) => sum + payment.amount, 0), 
      icon: <FaCheckCircle className="text-3xl text-[#3AB549]" />, 
      change: "+18%", 
      trend: "up" 
    },
    { 
      title: "প্রসেসিং পেমেন্ট", 
      value: "৳" + allPayments
        .filter(p => p.status === 'processing')
        .reduce((sum, payment) => sum + payment.amount, 0), 
      icon: <FaClock className="text-3xl text-[#3AB549]" />, 
      change: "+5%", 
      trend: "up" 
    },
    { 
      title: "ব্যর্থ পেমেন্ট", 
      value: "৳" + allPayments
        .filter(p => p.status === 'failed')
        .reduce((sum, payment) => sum + payment.amount, 0), 
      icon: <FaExclamationTriangle className="text-3xl text-[#3AB549]" />, 
      change: "-2%", 
      trend: "down" 
    }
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
            পেমেন্ট <span className="text-white">ইতিহাস</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            আপনার সকল পেমেন্ট এবং ট্রান্সাকশনের ইতিহাস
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
                placeholder="পেমেন্ট আইডি, এফিলিয়েট বা ট্রান্সাকশন আইডি খুঁজুন..."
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
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Status Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">স্ট্যাটাস</label>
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

                  {/* Method Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">পদ্ধতি</label>
                    <select
                      value={filters.method}
                      onChange={(e) => setFilters({...filters, method: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[#3AB549] focus:border-[#3AB549]"
                    >
                      {methodOptions.map((method) => (
                        <option key={method} value={method}>{method}</option>
                      ))}
                    </select>
                  </div>

                  {/* Type Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ধরণ</label>
                    <select
                      value={filters.type}
                      onChange={(e) => setFilters({...filters, type: e.target.value})}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-[#3AB549] focus:border-[#3AB549]"
                    >
                      {typeOptions.map((type) => (
                        <option key={type} value={type}>{type}</option>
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
              {filteredPayments.length} টি পেমেন্ট পাওয়া গেছে
            </h3>
            {(filters.status !== 'সকল' || filters.method !== 'সকল' || filters.type !== 'সকল') && (
              <p className="text-gray-600 text-sm">
                ফিল্টার: 
                {filters.status !== 'সকল' && <span className="font-medium ml-1">{filters.status}</span>}
                {filters.method !== 'সকল' && <span className="font-medium ml-1">{filters.method}</span>}
                {filters.type !== 'সকল' && <span className="font-medium ml-1">{filters.type}</span>}
              </p>
            )}
          </div>
        </div>

        {/* Payments Table */}
        {filteredPayments.length > 0 ? (
          <>
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পেমেন্ট আইডি</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">এফিলিয়েট</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">তারিখ</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পরিমাণ</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">পদ্ধতি</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ট্রান্সাকশন আইডি</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ধরণ</th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentPayments.map((payment) => (
                      <motion.tr
                        key={payment.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ backgroundColor: 'rgba(58, 181, 73, 0.05)' }}
                        className="hover:bg-[#3AB549]/5 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{payment.id}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.affiliate}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.date}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">৳{payment.amount}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center">
                            {getMethodIcon(payment.method)}
                            <span className="ml-2">{payment.method}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.transactionId}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`flex items-center ${getTypeIcon(payment.type).color} px-3 py-1 rounded-full text-xs font-medium w-fit`}>
                            {getTypeIcon(payment.type).icon}
                            <span className="ml-1">
                              {payment.type === 'payout' && 'পেমেন্ট'}
                              {payment.type === 'refund' && 'রিফান্ড'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`flex items-center ${getStatusIcon(payment.status).color} px-3 py-1 rounded-full text-xs font-medium w-fit`}>
                            {getStatusIcon(payment.status).icon}
                            <span className="ml-1">
                              {payment.status === 'completed' && 'সম্পূর্ণ'}
                              {payment.status === 'processing' && 'প্রসেসিং'}
                              {payment.status === 'failed' && 'ফেইলড'}
                            </span>
                          </div>
                        </td>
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
              <h3 className="text-xl font-bold text-gray-800 mb-2">কোন পেমেন্ট পাওয়া যায়নি</h3>
              <p className="text-gray-600 mb-4">আপনার ফিল্টারের সাথে মিলে যায় এমন কোন পেমেন্ট পাওয়া যায়নি</p>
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
          <h2 className="text-3xl font-bold mb-6">আপনার পেমেন্ট হিস্ট্রি ডাউনলোড করুন</h2>
          <p className="text-xl mb-8 opacity-90">
            CSV বা PDF ফরম্যাটে আপনার সম্পূর্ণ পেমেন্ট হিস্ট্রি ডাউনলোড করুন
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-[#3AB549] px-8 py-3 rounded-lg font-bold text-lg shadow-lg transition-colors">
              CSV ডাউনলোড
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
              PDF ডাউনলোড
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentHistory;