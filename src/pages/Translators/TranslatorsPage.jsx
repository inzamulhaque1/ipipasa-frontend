/* eslint-disable no-unused-vars */
import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaTimes, FaSpinner } from 'react-icons/fa';
import useAxios from '../../hooks/useAxios';
import { Link } from 'react-router-dom';

const TranslatorsPage = () => {
  const { data: apiData, loading, error } = useAxios('translators');
  const baseURL = import.meta.env.VITE_BASE_URL || "https://demo.ipipasa.com/";

  // State management
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const translatorsPerPage = 8;

  // Memoize processed translators
  const allTranslators = useMemo(() => {
    if (!apiData) return [];

    return apiData.map(translator => ({
      id: translator.id,
      name: translator.name || "নাম উল্লেখ নেই",
      label: translator.label || "",
      image: translator.icon ? `${baseURL}${translator.icon}?w=400&h=400&fit=cover&auto=format` : "/default-translator.jpg",
      placeholder: translator.icon ? `${baseURL}${translator.icon}?w=20&h=20&blur=10` : "/default-translator.jpg",
    }));
  }, [apiData, baseURL]);

  // Memoize filtered translators
  const filteredTranslators = useMemo(() => {
    if (allTranslators.length === 0) return [];

    return allTranslators.filter(translator =>
      translator.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allTranslators, searchTerm]);

  // Memoize pagination calculations
  const paginationData = useMemo(() => {
    const indexOfLastTranslator = currentPage * translatorsPerPage;
    const indexOfFirstTranslator = indexOfLastTranslator - translatorsPerPage;
    const currentTranslators = filteredTranslators.slice(indexOfFirstTranslator, indexOfLastTranslator);
    const totalPages = Math.ceil(filteredTranslators.length / translatorsPerPage);

    return { currentTranslators, totalPages, indexOfFirstTranslator, indexOfLastTranslator };
  }, [filteredTranslators, currentPage]);

  // Reset to first page when search term changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  // Preload images for current page
  useEffect(() => {
    paginationData.currentTranslators.forEach(translator => {
      const img = new Image();
      img.src = translator.image;
    });
  }, [paginationData.currentTranslators]);

  // Optimized pagination function
  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= paginationData.totalPages && pageNumber !== currentPage) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-5xl text-[#3AB549] mx-auto mb-4" />
          <p className="text-xl font-medium text-gray-700">অনুবাদকদের তথ্য লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">ত্রুটি ঘটেছে</h2>
          <p className="text-gray-700 mb-4">{error.message || "অনুবাদকদের তথ্য লোড করতে সমস্যা হয়েছে"}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-2 rounded-lg font-medium"
          >
            পুনরায় চেষ্টা করুন
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-[#f8f9fa] to-[#e9ecef] min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-[#3AB549] to-[#2d9639] py-24 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/islamic-pattern.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            ইসলামিক <span className="text-white">অনুবাদকদের গ্যালারি</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            {allTranslators.length}+ বিশিষ্ট অনুবাদক ও তাদের অনূদিত গ্রন্থ সম্পর্কে জানুন
          </motion.p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 sticky top-0 z-10">
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-[#3AB549]" />
            </div>
            <input
              type="text"
              placeholder="অনুবাদক খুঁজুন..."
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
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <h3 className="text-xl font-bold text-gray-800">
            {filteredTranslators.length} জন অনুবাদক পাওয়া গেছে
          </h3>
        </div>

        {/* Translators Grid */}
        {allTranslators.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginationData.currentTranslators.map((translator) => (
                <TranslatorCard key={translator.id} translator={translator} />
              ))}
            </div>

            {/* Pagination - Only show if there are multiple pages */}
            {paginationData.totalPages > 1 && (
              <PaginationComponent
                currentPage={currentPage}
                totalPages={paginationData.totalPages}
                onPageChange={paginate}
              />
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 mx-auto bg-[#3AB549]/10 rounded-full flex items-center justify-center mb-4">
                <FaSearch className="text-[#3AB549] text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">কোন অনুবাদক পাওয়া যায়নি</h3>
              <p className="text-gray-600 mb-4">আপনার অনুসন্ধানের সাথে মিলে যায় এমন কোন অনুবাদক পাওয়া যায়নি</p>
              <button
                onClick={() => setSearchTerm("")}
                className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-2 rounded-lg font-medium"
              >
                অনুসন্ধান সরান
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Call to Action */}
      <div className="bg-gradient-to-r from-[#3AB549] to-[#2d9639] py-16 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">আরও ইসলামিক জ্ঞান অন্বেষণ করুন</h2>
          <p className="text-xl mb-8 opacity-90">
            আমাদের বিশাল বই সংগ্রহ থেকে আপনার পছন্দের ইসলামিক বই খুঁজে নিন
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white hover:bg-gray-100 text-[#3AB549] px-8 py-3 rounded-lg font-bold text-lg shadow-lg transition-colors">
              সব বই দেখুন
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-lg font-bold text-lg transition-colors">
              বিশেষ অফার
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Optimized Translator Card Component with image loading states
const TranslatorCard = ({ translator }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true, margin: "50px" }}
      whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)" }}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 transition-all duration-300"
    >
      {/* Translator Image */}
      <div className="relative h-72 bg-gray-100 overflow-hidden aspect-square">
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <FaSpinner className="animate-spin text-[#3AB549]" />
          </div>
        )}
        
        {/* Placeholder image (blurred and small) */}
        {!imageError && (
          <img
            src={translator.placeholder}
            alt=""
            className="absolute inset-0 w-full h-full object-cover blur-sm"
            style={{ display: imageLoaded ? 'none' : 'block' }}
          />
        )}
        
        {/* Main image */}
        <img
          src={imageError ? "/default-translator.jpg" : translator.image}
          alt={translator.name}
          width={400}
          height={400}
          className={`w-full h-full object-cover transition-transform duration-500 hover:scale-105 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
        
        {translator.label && (
          <span className="absolute top-3 right-3 bg-[#3AB549] text-white px-2 py-1 rounded-full text-xs font-bold">
            {translator.label}
          </span>
        )}
      </div>

      {/* Translator Info */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-1 line-clamp-2">{translator.name}</h3>
        <div className="flex justify-between items-center">
          <Link to={`/translator/${translator.id}`}>
          <button className="bg-[#3AB549]/10 hover:bg-[#3AB549]/20 text-[#3AB549] w-full px-3 py-1 rounded-lg text-sm font-medium transition-colors">
            বই দেখুন
          </button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

// Optimized Pagination Component
const PaginationComponent = ({ currentPage, totalPages, onPageChange }) => (
  <div className="flex justify-center mt-12">
    <nav className="flex items-center gap-1">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        পূর্বের
      </button>

      {currentPage > 2 && (
        <button
          onClick={() => onPageChange(1)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10"
        >
          1
        </button>
      )}

      {currentPage > 3 && <span className="px-2">...</span>}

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
            onClick={() => onPageChange(pageNum)}
            className={`px-4 py-2 rounded-lg ${
              currentPage === pageNum
                ? 'bg-[#3AB549] text-white border-[#3AB549]'
                : 'border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10'
            }`}
          >
            {pageNum}
          </button>
        );
      })}

      {currentPage < totalPages - 2 && <span className="px-2">...</span>}

      {currentPage < totalPages - 1 && totalPages > 1 && (
        <button
          onClick={() => onPageChange(totalPages)}
          className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10"
        >
          {totalPages}
        </button>
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-[#3AB549]/10 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        পরের
      </button>
    </nav>
  </div>
);

export default TranslatorsPage;