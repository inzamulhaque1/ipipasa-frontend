/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  X,
  ChevronDown,
  Star,
  ShoppingCart,
  Heart,
  Eye,
  Grid,
  List,
  SlidersHorizontal,
} from "lucide-react";
import { Link } from "react-router-dom";

const AllBooks = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [sortBy, setSortBy] = useState("name");
  const [viewMode, setViewMode] = useState("grid");
  const [showFilters, setShowFilters] = useState(false);

  // Sample books data - expanded for demonstration
const allBooks = [
  {
    id: 1,
    title: "তাফসীরে ইবনে কাসীর (১-১৫ খণ্ড)",
    author: "ইমাম ইবনে কাসীর",
    originalPrice: 4500,
    discountPrice: 3600,
    discount: 20,
    rating: 4.9,
    reviews: 342,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "তাফসীর",
    description: "কুরআনের সর্বাধিক প্রসিদ্ধ ও গ্রহণযোগ্য তাফসীর গ্রন্থ"
  },
  {
    id: 2,
    title: "সহীহ বুখারী শরীফ (১-৭ খণ্ড)",
    author: "ইমাম বুখারী (রহ.)",
    originalPrice: 3500,
    discountPrice: 2800,
    discount: 20,
    rating: 4.8,
    reviews: 289,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "হাদীস",
    description: "সবচেয়ে বিশুদ্ধ হাদীস সংকলন"
  },
  {
    id: 3,
    title: "রিয়াদুস সালেহীন (বাংলা অনুবাদ)",
    author: "ইমাম নববী (রহ.)",
    originalPrice: 800,
    discountPrice: 640,
    discount: 20,
    rating: 4.7,
    reviews: 215,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "আখলাক",
    description: "ইসলামী আদব-কায়দা ও নৈতিকতা বিষয়ক হাদীস সংকলন"
  },
  {
    id: 4,
    title: "বিদায়া ওয়ান নিহায়া (১-১৪ খণ্ড)",
    author: "ইবনে কাসীর (রহ.)",
    originalPrice: 5600,
    discountPrice: 4480,
    discount: 20,
    rating: 4.9,
    reviews: 178,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "ইতিহাস",
    description: "সৃষ্টির শুরু থেকে কিয়ামত পর্যন্ত ইতিহাস"
  },
  {
    id: 5,
    title: "ফিকহুস সুন্নাহ (১-৩ খণ্ড)",
    author: "সাইয়েদ সাবেক",
    originalPrice: 1500,
    discountPrice: 1200,
    discount: 20,
    rating: 4.6,
    reviews: 256,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "ফিকহ",
    description: "সুন্নাহ ভিত্তিক ফিকহ শাস্ত্র"
  },
  {
    id: 6,
    title: "কিতাবুত তাওহীদ",
    author: "শায়খ মুহাম্মাদ ইবনে আব্দুল ওয়াহহাব",
    originalPrice: 400,
    discountPrice: 320,
    discount: 20,
    rating: 4.8,
    reviews: 412,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "আকীদা",
    description: "তাওহীদের মৌলিক বিষয়াবলী"
  },
  {
    id: 7,
    title: "সীরাতে মুস্তফা (সা.)",
    author: "ইদ্রিস কান্ধলভী",
    originalPrice: 1200,
    discountPrice: 960,
    discount: 20,
    rating: 4.7,
    reviews: 198,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "সীরাত",
    description: "রাসূল (সা.)-এর পূর্ণাঙ্গ জীবনী"
  },
  {
    id: 8,
    title: "আল-কুরআনুল করীম (আরবী-বাংলা)",
    author: "প্রফেসর ড. মুহাম্মাদ মুজীবুর রহমান",
    originalPrice: 600,
    discountPrice: 480,
    discount: 20,
    rating: 5.0,
    reviews: 587,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "কুরআন",
    description: "সহজ বাংলা অনুবাদসহ পবিত্র কুরআন"
  },
  {
    id: 9,
    title: "মিশকাতুল মাসাবীহ (১-৩ খণ্ড)",
    author: "ইমাম তিবরিযী (রহ.)",
    originalPrice: 1800,
    discountPrice: 1440,
    discount: 20,
    rating: 4.8,
    reviews: 165,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "হাদীস",
    description: "হাদীসের প্রসিদ্ধ সংকলন"
  },
  {
    id: 10,
    title: "ইহইয়াউ উলুমিদ্দীন (১-৪ খণ্ড)",
    author: "ইমাম গাজ্জালী (রহ.)",
    originalPrice: 2800,
    discountPrice: 2240,
    discount: 20,
    rating: 4.9,
    reviews: 132,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "তাসাউফ",
    description: "ইসলামী জ্ঞান-বিজ্ঞানের পুনর্জীবন"
  },
  {
    id: 11,
    title: "আল-আদাবুল মুফরাদ",
    author: "ইমাম বুখারী (রহ.)",
    originalPrice: 500,
    discountPrice: 400,
    discount: 20,
    rating: 4.6,
    reviews: 203,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "আখলাক",
    description: "ইসলামী শিষ্টাচার সংক্রান্ত হাদীস"
  },
  {
    id: 12,
    title: "তাফসীরে জালালাইন",
    author: "জালালুদ্দীন মাহাল্লী ও সুয়ূতী",
    originalPrice: 700,
    discountPrice: 560,
    discount: 20,
    rating: 4.5,
    reviews: 187,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "তাফসীর",
    description: "প্রসিদ্ধ সংক্ষিপ্ত তাফসীর গ্রন্থ"
  },
  {
    id: 13,
    title: "ফাযায়েলে আমাল",
    author: "শায়খুল হাদীস মাওলানা জাকারিয়া",
    originalPrice: 450,
    discountPrice: 360,
    discount: 20,
    rating: 4.7,
    reviews: 321,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "আমল",
    description: "নেক আমলের ফযীলত সংক্রান্ত হাদীস"
  },
  {
    id: 14,
    title: "সহীহ মুসলিম শরীফ (১-৭ খণ্ড)",
    author: "ইমাম মুসলিম (রহ.)",
    originalPrice: 3200,
    discountPrice: 2560,
    discount: 20,
    rating: 4.8,
    reviews: 234,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "হাদীস",
    description: "সহীহ হাদীসের দ্বিতীয় প্রামাণ্য সংকলন"
  },
  {
    id: 15,
    title: "আর-রাহীকুল মাখতূম",
    author: "সফিউর রহমান মুবারকপুরী",
    originalPrice: 350,
    discountPrice: 280,
    discount: 20,
    rating: 4.9,
    reviews: 456,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "সীরাত",
    description: "রাসূল (সা.)-এর জীবনীর উপর লিখিত আধুনিক গ্রন্থ"
  },
  {
    id: 16,
    title: "সহীহ তিরমিযী শরীফ (১-৪ খণ্ড)",
    author: "ইমাম তিরমিযী (রহ.)",
    originalPrice: 2400,
    discountPrice: 1920,
    discount: 20,
    rating: 4.7,
    reviews: 189,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "হাদীস",
    description: "সুনানে তিরমিযী নামে প্রসিদ্ধ হাদীস গ্রন্থ"
  },
  {
    id: 17,
    title: "ফিকহুস সুন্নাহ লিন নিসা",
    author: "ড. আব্দুল হালীম আবু শুক্কাহ",
    originalPrice: 600,
    discountPrice: 480,
    discount: 20,
    rating: 4.6,
    reviews: 278,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "ফিকহ",
    description: "নারীদের জন্য সুন্নাহ ভিত্তিক ফিকহ"
  },
  {
    id: 18,
    title: "হাশরের মাঠ থেকে জান্নাত-জাহান্নাম",
    author: "মাওলানা আশরাফ আলী থানভী (রহ.)",
    originalPrice: 300,
    discountPrice: 240,
    discount: 20,
    rating: 4.8,
    reviews: 412,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "আখিরাত",
    description: "মৃত্যুপরবর্তী জীবন সম্পর্কে বিস্তারিত আলোচনা"
  },
  {
    id: 19,
    title: "ইসলামের অর্থনৈতিক ব্যবস্থা",
    author: "ড. মুহাম্মাদ নেজামুদ্দীন",
    originalPrice: 400,
    discountPrice: 320,
    discount: 20,
    rating: 4.5,
    reviews: 156,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "অর্থনীতি",
    description: "ইসলামী অর্থনীতির মৌলিক নীতিমালা"
  },
  {
    id: 20,
    title: "নামাযের হাকীকত",
    author: "মাওলানা ওয়াহীদুজ্জামান (রহ.)",
    originalPrice: 200,
    discountPrice: 160,
    discount: 20,
    rating: 4.9,
    reviews: 523,
    image: "https://www.sharjah.ac.ae/_next/image?url=https%3A%2F%2Fapi.sharjah.ac.ae%2F-%2Fjssmedia%2Fproject%2Fuos%2Fsites%2Fuos%2Fhero-banner%2Fsharia%2Fsharia-2-550.jpg&w=1080&q=75",
    category: "নামায",
    description: "নামাযের আধ্যাত্মিক তাৎপর্য ও গুরুত্ব"
  },
  
];

  const categories = [
    "সব",
    "তাফসীর",
    "হাদীস",
    "আখলাক",
    "ইতিহাস",
    "ফিকহ",
    "আকীদা",
    "সীরাত",
    "কুরআন",
    "তাসাউফ",
  ];

  // Filter and sort books
  const filteredBooks = useMemo(() => {
    let filtered = allBooks.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === "সব" ||
        book.category === selectedCategory;
      const matchesPrice =
        (!priceRange.min || book.discountPrice >= parseInt(priceRange.min)) &&
        (!priceRange.max || book.discountPrice <= parseInt(priceRange.max));

      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort books
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);
        case "price-low":
          return a.discountPrice - b.discountPrice;
        case "price-high":
          return b.discountPrice - a.discountPrice;
        case "rating":
          return b.rating - a.rating;
        case "newest":
          return b.id - a.id;
        default:
          return 0;
      }
    });

    return filtered;
  }, [searchTerm, selectedCategory, priceRange, sortBy]);

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={14}
        className={
          index < Math.floor(rating)
            ? "fill-[#3AB549] text-[#3AB549]"
            : "text-gray-300"
        }
      />
    ));
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("");
    setPriceRange({ min: "", max: "" });
    setSortBy("name");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-2 sm:mb-4 relative">
            সকল ইসলামিক বই
            <div className="absolute -bottom-1 sm:-bottom-2 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 lg:w-24 h-0.5 sm:h-1 bg-[#3AB549] rounded-full"></div>
          </h1>
          <p className="text-sm sm:text-base lg:text-lg text-gray-600 max-w-2xl mx-auto px-4">
            আমাদের সম্পূর্ণ ইসলামিক বই সংগ্রহ ব্রাউজ করুন
          </p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-3 sm:p-4 lg:p-6 mb-4 sm:mb-6 lg:mb-8 border border-gray-100">
          {/* Main Search and Category Row */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center mb-3 sm:mb-0">
            {/* Search */}
            <div className="relative flex-1">
              <Search
                className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="বই বা লেখকের নাম খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
            </div>

            {/* Category Filter */}
            <div className="relative w-full sm:w-40 lg:w-48">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent transition-all duration-300 appearance-none bg-white text-sm sm:text-base"
              >
                {categories.map((category) => (
                  <option
                    key={category}
                    value={category === "সব" ? "" : category}
                  >
                    {category}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                size={18}
              />
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 bg-[#3AB549] text-white rounded-lg sm:rounded-xl hover:bg-[#2d9639] transition-all duration-300 transform hover:scale-105 text-sm sm:text-base font-medium"
            >
              <SlidersHorizontal size={18} />
              <span className="hidden sm:inline">ফিল্টার</span>
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-200 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {/* Price Range */}
                <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    মূল্য পরিসীমা (৳)
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="number"
                      placeholder="সর্বনিম্ন"
                      value={priceRange.min}
                      onChange={(e) =>
                        setPriceRange((prev) => ({
                          ...prev,
                          min: e.target.value,
                        }))
                      }
                      className="w-full sm:flex-1 px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent text-sm transition-all duration-300"
                    />
                    <input
                      type="number"
                      placeholder="সর্বোচ্চ"
                      value={priceRange.max}
                      onChange={(e) =>
                        setPriceRange((prev) => ({
                          ...prev,
                          max: e.target.value,
                        }))
                      }
                      className="w-full sm:flex-1 px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent text-sm transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Sort By */}
                <div className="col-span-1">
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
                    সাজান
                  </label>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3AB549] focus:border-transparent appearance-none bg-white text-sm transition-all duration-300"
                    >
                      <option value="name">নাম অনুযায়ী</option>
                      <option value="price-low">কম দাম</option>
                      <option value="price-high">বেশি দাম</option>
                      <option value="rating">রেটিং</option>
                      <option value="newest">নতুন</option>
                    </select>
                    <ChevronDown
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                      size={16}
                    />
                  </div>
                </div>

                {/* Clear Filters */}
                <div className="col-span-1 flex items-end">
                  <button
                    onClick={clearFilters}
                    className="w-full px-3 sm:px-4 py-2.5 border border-[#3AB549] text-[#3AB549] rounded-lg hover:bg-[#3AB549] hover:text-white transition-all duration-300 text-sm font-medium transform hover:scale-105"
                  >
                    ফিল্টার মুছুন
                  </button>
                </div>

                {/* View Mode Toggle - Mobile Friendly */}
                <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex items-end">
                  <div className="flex w-full bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`flex-1 p-2 rounded-md transition-all duration-300 flex items-center justify-center ${
                        viewMode === "grid"
                          ? "bg-[#3AB549] text-white shadow-md"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <Grid size={16} />
                      <span className="ml-1 text-xs hidden md:inline">
                        গ্রিড
                      </span>
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`flex-1 p-2 rounded-md transition-all duration-300 flex items-center justify-center ${
                        viewMode === "list"
                          ? "bg-[#3AB549] text-white shadow-md"
                          : "text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      <List size={16} />
                      <span className="ml-1 text-xs hidden md:inline">
                        তালিকা
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-4">
          <div className="text-gray-600 text-sm sm:text-base">
            <span className="font-semibold text-[#3AB549]">
              {filteredBooks.length}
            </span>{" "}
            টি বই পাওয়া গেছে
          </div>

          {/* View Mode Toggle for larger screens */}
          <div className="hidden sm:flex items-center gap-2 bg-white rounded-lg p-1 shadow-md border border-gray-100">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-md transition-all duration-300 ${
                viewMode === "grid"
                  ? "bg-[#3AB549] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Grid size={18} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-md transition-all duration-300 ${
                viewMode === "list"
                  ? "bg-[#3AB549] text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {/* Books Grid/List */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-12 sm:py-16">
            <div className="text-4xl sm:text-6xl mb-4">📚</div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
              কোন বই পাওয়া যায়নি
            </h3>
            <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base px-4">
              অন্য কিছু খুঁজে দেখুন বা ফিল্টার পরিবর্তন করুন
            </p>
            <button
              onClick={clearFilters}
              className="px-4 sm:px-6 py-2 sm:py-3 bg-[#3AB549] text-white rounded-lg sm:rounded-xl hover:bg-[#2d9639] transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
            >
              সব ফিল্টার মুছুন
            </button>
          </div>
        ) : (
          <div
            className={`${
              viewMode === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-6"
                : "space-y-3 sm:space-y-4"
            }`}
          >
            {filteredBooks.map((book, index) =>
              viewMode === "grid" ? (
                // Grid View - Mobile Optimized
                <div
                  key={book.id}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 sm:hover:-translate-y-2 border border-gray-100 overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Book Image */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10 p-3 sm:p-4">
                    <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10">
                      <span className="bg-[#3AB549] text-white px-2 py-1 rounded-full text-xs font-semibold">
                        -{book.discount}%
                      </span>
                    </div>

                    <div className="absolute top-2 sm:top-3 left-2 sm:left-3 z-10">
                      <span className="bg-white text-[#3AB549] px-2 py-1 rounded-full text-xs font-medium border border-[#3AB549]/20">
                        {book.category}
                      </span>
                    </div>

                    <div className="relative group/image">
                      <img
                        src={book.image}
                        alt={book.title}
                        className="w-full h-72 object-cover rounded-lg sm:rounded-xl group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Hover Overlay */}
                      <div className="absolute inset-0 bg-[#3AB549]/20 rounded-lg sm:rounded-xl flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Link to={"/book-details"}>
                          {" "}
                          <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                            <Eye size={16} />
                          </button>
                        </Link>
                        <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                          <Heart size={16} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Book Details */}
                  <div className="p-3 sm:p-4">
                    <h3 className="text-sm sm:text-lg font-bold text-gray-800 mb-1 sm:mb-2 line-clamp-2 group-hover:text-[#3AB549] transition-colors duration-300 leading-tight">
                      {book.title}
                    </h3>

                    <p className="text-gray-600 mb-2 text-xs sm:text-sm">
                      {book.author}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
                      <div className="flex gap-0.5 sm:gap-1">
                        {renderStars(book.rating)}
                      </div>
                      <span className="text-xs text-gray-600">
                        ({book.reviews})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="text-lg sm:text-xl font-bold text-[#3AB549]">
                          ৳{book.discountPrice}
                        </span>
                        <span className="text-xs sm:text-sm text-gray-500 line-through">
                          ৳{book.originalPrice}
                        </span>
                      </div>
                    </div>

                    {/* Add to Cart Button */}
                    <button className="w-full bg-[#3AB549] hover:bg-[#2d9639] text-white py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 group/button text-xs sm:text-sm">
                      <ShoppingCart
                        size={14}
                        className="group-hover/button:animate-bounce"
                      />
                      কার্টে যোগ করুন
                    </button>
                  </div>
                </div>
              ) : (
                // List View - Mobile Optimized
                <div
                  key={book.id}
                  className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Book Image */}
                    <div className="relative w-full sm:w-32 md:w-40 lg:w-48 h-48 sm:h-auto overflow-hidden bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10 p-3 sm:p-4">
                      <div className="absolute top-2 sm:top-3 right-2 sm:right-3 z-10">
                        <span className="bg-[#3AB549] text-white px-2 py-1 rounded-full text-xs font-semibold">
                          -{book.discount}%
                        </span>
                      </div>

                      <img
                        src={book.image}
                        alt={book.title}
                        className="w-full h-full object-cover rounded-lg sm:rounded-xl group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Book Details */}
                    <div className="flex-1 p-4 sm:p-6">
                      <div className="flex flex-col lg:flex-row justify-between h-full gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="bg-[#3AB549]/10 text-[#3AB549] px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium">
                              {book.category}
                            </span>
                          </div>

                          <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800 mb-1 sm:mb-2 group-hover:text-[#3AB549] transition-colors duration-300">
                            {book.title}
                          </h3>

                          <p className="text-gray-600 mb-2 text-sm sm:text-base">
                            লেখক: {book.author}
                          </p>

                          <p className="text-gray-600 mb-3 sm:mb-4 text-xs sm:text-sm">
                            {book.description}
                          </p>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-3 sm:mb-4">
                            <div className="flex gap-1">
                              {renderStars(book.rating)}
                            </div>
                            <span className="text-xs sm:text-sm text-gray-600">
                              {book.rating} ({book.reviews} রিভিউ)
                            </span>
                          </div>
                        </div>

                        {/* Price and Actions */}
                        <div className="flex flex-row lg:flex-col justify-between lg:justify-between items-end lg:items-end gap-4">
                          <div className="text-left lg:text-right">
                            <div className="text-xl sm:text-2xl font-bold text-[#3AB549] mb-1">
                              ৳{book.discountPrice}
                            </div>
                            <div className="text-sm sm:text-lg text-gray-500 line-through">
                              ৳{book.originalPrice}
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button className="p-2 sm:p-3 border border-[#3AB549] text-[#3AB549] rounded-lg sm:rounded-xl hover:bg-[#3AB549] hover:text-white transition-all duration-300 transform hover:scale-105">
                              <Heart size={16} />
                            </button>
                            <button className="p-2 sm:p-3 border border-[#3AB549] text-[#3AB549] rounded-lg sm:rounded-xl hover:bg-[#3AB549] hover:text-white transition-all duration-300 transform hover:scale-105">
                              <Eye size={16} />
                            </button>
                            <button className="px-3 sm:px-6 py-2 sm:py-3 bg-[#3AB549] hover:bg-[#2d9639] text-white rounded-lg sm:rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 group/button text-xs sm:text-sm">
                              <ShoppingCart
                                size={16}
                                className="group-hover/button:animate-bounce"
                              />
                              <span className="hidden sm:inline">
                                কার্টে যোগ করুন
                              </span>
                              <span className="sm:hidden">কার্ট</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
          opacity: 0;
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

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default AllBooks;
