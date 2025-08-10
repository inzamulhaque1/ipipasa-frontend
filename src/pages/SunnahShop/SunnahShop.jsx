/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { Search, Filter, X, Star, ShoppingCart, Heart, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const SunnahShop = () => {



  // Sample product data
  const allProducts = [
    { id: 1, name: "মিসওয়াক", price: 50, category: "সুন্নাহ্ সামগ্রী", rating: 4.8, reviews: 120, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP83XllYqDTQ2tRl9-x3pFssruRXWDKkcuvQ&s", isNew: true },
    { id: 2, name: "তাসবিহ", price: 150, category: "যিকরের সরঞ্জাম", rating: 4.5, reviews: 85, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg", isPopular: true },
    { id: 3, name: "ইসলামিক পোশাক (পুরুষ)", price: 1200, category: "পোশাক", rating: 4.7, reviews: 210, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg" },
    { id: 4, name: "ইসলামিক পোশাক (মহিলা)", price: 1500, category: "পোশাক", rating: 4.9, reviews: 180, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg", isNew: true },
    { id: 5, name: "আতর", price: 300, category: "সুগন্ধি", rating: 4.6, reviews: 95, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg" },
    { id: 6, name: "কুরআন স্ট্যান্ড", price: 450, category: "সুন্নাহ্ সামগ্রী", rating: 4.4, reviews: 65, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg" },
    { id: 7, name: "হিজাব", price: 350, category: "পোশাক", rating: 4.8, reviews: 240, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg", isPopular: true },
    { id: 8, name: "দোয়ার বই", price: 200, category: "বই", rating: 4.7, reviews: 110, image: "https://ajkerarban.com/public/images/2024-11/IMG_20241120_224056_(800_x_450_pixel)_original_1732120920.jpg" },
  ];

  // State management
  const [products, setProducts] = useState(allProducts);
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [sortOption, setSortOption] = useState('default');

  // Unique categories
  const categories = [...new Set(allProducts.map(product => product.category))];

  // Filter products based on search and filters
  useEffect(() => {
    let filtered = allProducts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase()))
    }

    // Category filter
    if (selectedCategories.length > 0) {
      filtered = filtered.filter(product =>
        selectedCategories.includes(product.category))
    }

    // Price filter
    filtered = filtered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1])

    // Sorting
    switch (sortOption) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered = filtered.filter(product => product.isPopular);
        break;
      case 'new':
        filtered = filtered.filter(product => product.isNew);
        break;
      default:
        break;
    }

    setProducts(filtered);
  }, [searchTerm, selectedCategories, priceRange, sortOption]);

  // Toggle category selection
  const toggleCategory = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  // Render star ratings
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={14}
        className={index < Math.floor(rating) ? 'fill-[#3AB549] text-[#3AB549]' : 'text-gray-300'}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-4 sm:py-8 px-3 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-3 sm:mb-4 relative">
          সুন্নাহ্ শপ
          <div className="absolute -bottom-1 sm:-bottom-2 left-1/2 transform -translate-x-1/2 w-20 sm:w-24 h-0.5 sm:h-1 bg-[#3AB549] rounded-full"></div>
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-2">
          রাসূল (সা.) এর সুন্নাহ্ অনুযায়ী পণ্য সংগ্রহ করুন
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="max-w-7xl mx-auto mb-6 sm:mb-8">
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="text-[#3AB549]" size={18} />
            </div>
            <input
              type="text"
              placeholder="পণ্য বা বিভাগ অনুসন্ধান করুন..."
              className="block w-full pl-10 pr-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#3AB549] focus:border-[#3AB549] outline-none transition-all duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <X className="text-gray-400 hover:text-[#3AB549]" size={18} />
              </button>
            )}
          </div>

          {/* Filter and Sort Controls */}
          <div className="flex gap-2 sm:gap-3 w-full md:w-auto">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-1 sm:gap-2 bg-white border border-[#3AB549] text-[#3AB549] hover:bg-[#3AB549] hover:text-white px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-medium transition-all duration-300 text-sm sm:text-base"
            >
              <Filter size={16} />
              ফিল্টার
              {showFilters ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="bg-white border border-[#3AB549] text-[#3AB549] px-3 sm:px-4 py-2 sm:py-3 rounded-xl font-medium focus:ring-2 focus:ring-[#3AB549] outline-none transition-all duration-300 text-sm sm:text-base"
            >
              <option value="default">ডিফল্ট সাজান</option>
              <option value="price-low">দাম: কম থেকে বেশি</option>
              <option value="price-high">দাম: বেশি থেকে কম</option>
              <option value="rating">রেটিং অনুযায়ী</option>
              <option value="popular">জনপ্রিয় পণ্য</option>
              <option value="new">নতুন পণ্য</option>
            </select>
          </div>
        </div>

        {/* Expanded Filters Panel */}
        {showFilters && (
          <div className="mt-4 sm:mt-6 bg-white p-4 sm:p-6 rounded-2xl shadow-lg border border-gray-100 animate-slide-down">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-gray-800">বিভাগ</h3>
                <div className="space-y-1 sm:space-y-2">
                  {categories.map(category => (
                    <div key={category} className="flex items-center">
                      <input
                        type="checkbox"
                        id={`cat-${category}`}
                        checked={selectedCategories.includes(category)}
                        onChange={() => toggleCategory(category)}
                        className="h-4 w-4 text-[#3AB549] focus:ring-[#3AB549] border-gray-300 rounded"
                      />
                      <label htmlFor={`cat-${category}`} className="ml-2 text-sm sm:text-base text-gray-700">
                        {category}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-gray-800">দামের পরিসীমা</h3>
                <div className="mb-1 sm:mb-2 flex justify-between text-xs sm:text-sm text-gray-600">
                  <span>৳{priceRange[0]}</span>
                  <span>৳{priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="2000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#3AB549]"
                />
                <input
                  type="range"
                  min="0"
                  max="2000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#3AB549] mt-3 sm:mt-4"
                />
              </div>

              {/* Badge Filters */}
              <div>
                <h3 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3 text-gray-800">বিশেষ পণ্য</h3>
                <div className="space-y-2 sm:space-y-3">
                  <button
                    onClick={() => setSortOption(sortOption === 'new' ? 'default' : 'new')}
                    className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1 sm:py-2 rounded-lg transition-all text-sm sm:text-base ${sortOption === 'new' ? 'bg-[#3AB549] text-white' : 'bg-gray-100 text-gray-700 hover:bg-[#3AB549]/10'}`}
                  >
                    <span className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-[#3AB549]"></span>
                    নতুন পণ্য
                  </button>
                  <button
                    onClick={() => setSortOption(sortOption === 'popular' ? 'default' : 'popular')}
                    className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-1 sm:py-2 rounded-lg transition-all text-sm sm:text-base ${sortOption === 'popular' ? 'bg-[#3AB549] text-white' : 'bg-gray-100 text-gray-700 hover:bg-[#3AB549]/10'}`}
                  >
                    <span className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-[#3AB549]"></span>
                    জনপ্রিয় পণ্য
                  </button>
                </div>
              </div>
            </div>

            {/* Clear Filters Button */}
            <div className="mt-4 sm:mt-6 flex justify-end">
              <button
                onClick={() => {
                  setSelectedCategories([]);
                  setPriceRange([0, 2000]);
                  setSortOption('default');
                }}
                className="text-[#3AB549] hover:underline flex items-center gap-1 text-sm sm:text-base"
              >
                <X size={14} />
                সব ফিল্টার সরান
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center py-8 sm:py-12">
            <div className="mx-auto w-20 sm:w-24 h-20 sm:h-24 bg-[#3AB549]/10 rounded-full flex items-center justify-center mb-3 sm:mb-4">
              <Search className="text-[#3AB549]" size={32} />
            </div>
            <h3 className="text-lg sm:text-xl font-medium text-gray-800 mb-1 sm:mb-2">কোন পণ্য পাওয়া যায়নি</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">আপনার অনুসন্ধানের সাথে মিলে যায় এমন কোন পণ্য পাওয়া যায়নি</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategories([]);
                setPriceRange([0, 2000]);
                setSortOption('default');
              }}
              className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-4 sm:px-6 py-1 sm:py-2 rounded-lg font-medium text-sm sm:text-base"
            >
              সব ফিল্টার সরান
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden h-40 sm:h-48 bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2 sm:top-3 left-2 sm:left-3 flex flex-col gap-1 sm:gap-2">
                    {product.isNew && (
                      <span className="bg-[#3AB549] text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold animate-pulse">
                        নতুন
                      </span>
                    )}
                    {product.isPopular && (
                      <span className="bg-[#3AB549] text-white px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-semibold">
                        জনপ্রিয়
                      </span>
                    )}
                  </div>

                  {/* Quick Actions */}
                  <div className="absolute inset-0 bg-[#3AB549]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2 sm:gap-3">
                    <button className="bg-white text-[#3AB549] p-1 sm:p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                      <Eye size={16} />
                    </button>
                    <button className="bg-white text-[#3AB549] p-1 sm:p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                      <Heart size={16} />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-3 sm:p-4">
                  <span className="text-xs font-medium text-[#3AB549]">{product.category}</span>
                  <h3 className="text-sm sm:text-lg font-semibold text-gray-800 mt-0.5 sm:mt-1 mb-1 sm:mb-2 group-hover:text-[#3AB549] transition-colors">
                    {product.name}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
                    <div className="flex gap-0.5 sm:gap-1">
                      {renderStars(product.rating)}
                    </div>
                    <span className="text-xs text-gray-500">({product.reviews})</span>
                  </div>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between mt-2 sm:mt-4">
                    <span className="text-lg sm:text-xl font-bold text-[#3AB549]">৳{product.price}</span>
                    <button className="bg-[#3AB549] hover:bg-[#2d9639] text-white p-1 sm:p-2 rounded-lg transition-all duration-300 transform hover:scale-110">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }
        
        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          background: #3AB549;
          cursor: pointer;
          border-radius: 50%;
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #3AB549;
          cursor: pointer;
          border-radius: 50%;
        }
      `}</style>
    </div>
  );
};

export default SunnahShop;