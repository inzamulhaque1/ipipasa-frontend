/* eslint-disable no-unused-vars */
import { Search, User, User2Icon } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import {
  FiUser,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiBook,
  FiStar,
  FiHeart,
  FiBell,
  FiLogIn,
  FiUserPlus,
} from "react-icons/fi";
import { ImProfile } from "react-icons/im";
import { MdMiscellaneousServices } from "react-icons/md";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [cartCount, setCartCount] = useState(3);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);

  // Refs for click outside handling
  const userMenuRef = useRef(null);
  const dropdownRefs = useRef([]);

  // Focus search input when opened
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  // Handle click outside to close search
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setSearchQuery('');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Handle search submission here
      console.log('Searching for:', searchQuery);
      // You can navigate to search results page or perform search
      setIsSearchOpen(false);
    }
  };

  // Islamic categories data
const islamicSubcategories = [
    { name: "ঈমান", path: "/all-books" },
    { name: "প্রিয় নবীজি-ﷺ", path: "/all-books" },
    { name: "নামাজ", path: "/all-books" },
    { name: "রোজা ও যাকাত", path: "/all-books" },
    { name: "হজ্ব, ওমরাহ ও কুরবানি", path: "/all-books" },
    { name: "ফিকাহ্ ও মাসাআলা মাসায়েল", path: "/all-books" },
    { name: "কুরআন ও তাফসীর", path: "/all-books" },
    { name: "হাদীস ও বিশ্লেষণ", path: "/all-books" },
    { name: "নবী রাসূল, সাহাবী ও ইসলামিক মনীষীদের জীবনীগ্রন্থ", path: "/all-books" },
    { name: "নবী পরিবার ও আহলে বাইত", path: "/all-books" },
    { name: "মৃত্যু, কবর, হাশর, কিয়ামত, জান্নাত ও জাহান্নাম", path: "/all-books" },
    { name: "দা'ওয়াতে ইসলামী", path: "/all-books" },
    { name: "কারবালা প্রসঙ্গ", path: "/all-books" },
    { name: "আহলে সুন্নাহ্ ওয়াল জামাত", path: "/all-books" },
    { name: "মিলাদুন্নবী ও সীরাতুন্নবী", path: "/all-books" },
    { name: "অজিফা এবং ইসলামিক বার মাসের আমল", path: "/all-books" },
    { name: "মতবাদ ও মোনাজেরা", path: "/all-books" },
    { name: "সূফিতত্ত্ব, আধ্যাত্নিক, আত্মশুদ্ধি ও আত্ম-উন্নয়ন", path: "/all-books" },
    { name: "ইসলামিক ইতিহাস ও ঐতিহ্য", path: "/all-books" },
    { name: "উপদেশমূলক বয়ান, নসীহত, বাণী", path: "/all-books" },
    { name: "ইসলামিক না'ত, গজল, কবিতা", path: "/all-books" },
    { name: "পারিবারিক জীবন, ইসলামিক আদর্শ ও নারী বিষয়ক", path: "/all-books" },
    { name: "মাইজ ভান্ডার দরবার শরীফ", path: "/all-books" },
    { name: "ইসলামিক অর্থনীতি ও সামাজিক প্রেক্ষাপট", path: "/all-books" },
    { name: "ইসলামিক স্বাস্থ্যবিধি, ইসলামিক জীবনধারা", path: "/all-books" },
    { name: "ইসলামে বিজ্ঞান ও রিসার্চ", path: "/all-books" },
    { name: "মাযহাব ও আক্বীদা বিষয়ক", path: "/all-books" },
    { name: "বিবিধ আমল ও তাবিজাত", path: "/all-books" },
    { name: "স্পেশাল প্যাকেজ অফার", path: "/all-books" },
    { name: "দরুদ ও মিলাদ শরীফ", path: "/all-books" },
    { name: "ফেরেস্তা ও জ্বিন জাতি সর্ম্পকে", path: "/all-books" },
    { name: "রচনা সমগ্র", path: "/all-books" },
    { name: "হালাল, হারাম ও গুনাহ সম্পর্কে", path: "/all-books" },
    { name: "মূল কিতাব", path: "/all-books" },
];

  const categories = [
    {
      name: "ইসলামিক",
      path: "/all-books",
      subcategories: islamicSubcategories,
      icon: FiBook,
      color: "text-white",
    },
    {
      name: "বই সেবা",
      path: "/book-services",
      subcategories: [
        { name: "ডেলিভারি", path: "/book-services" },
        { name: "রিটার্ন", path: "/book-services" },
        { name: "এক্সচেঞ্জ", path: "/book-services" },
        { name: "গিফট র‍্যাপিং", path: "/book-services" },
      ],
      icon: FiHeart,
      color: "text-white",
    },
    {
      name: "সুন্নাহ্ শপ",
      path: "/sunna-shop",
      subcategories: [
        { name: "ইসলামিক পণ্য", path: "/sunna-shop" },
        { name: "দৈনন্দিন পণ্য", path: "/sunna-shop" },
        { name: "পারফিউম", path: "/sunna-shop" },
        { name: "তসবিহ", path: "/sunna-shop" },
        { name: "কুরআন স্ট্যান্ড", path: "/sunna-shop" },
      ],
      icon: FiStar,
      color: "text-white",
    },
    {
      name: "জনপ্রিয় বই",
      path: "/popular-books",
      subcategories: [
        { name: "প্রিয় নবীজী", path: "/all-books" },
        { name: "ইসলাম ও ঐতিহ্য", path: "/all-books" },
        { name: "তাসাউফ, আধ্যাত্মিকতা, আত্মউন্নয়ন", path: "/all-books" },
      ],
      icon: FiStar,
      color: "text-white",
    },
    {
      name: "অন্যান্য",
      path: "/",
      subcategories: [
        { name: "কাফেলা", path: "/hajj-umrah" },
        { name: "প্রি-অর্ডার", path: "/pre-order" },
        { name: "লেখক", path: "/authors" },
        { name: "প্রকাশনী", path: "/publishers" },
        { name: "অনুবাদক", path: "/translators" },
      ],
      icon: MdMiscellaneousServices,
      color: "text-white",
    },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close user menu if clicked outside
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }

      // Close category dropdowns if clicked outside
      if (activeDropdown !== null) {
        const activeRef = dropdownRefs.current[activeDropdown];
        if (activeRef && !activeRef.contains(event.target)) {
          setActiveDropdown(null);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [activeDropdown]);

  // Handle mobile menu toggle
  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    // Close any open dropdowns when toggling mobile menu
    setActiveDropdown(null);
    // Prevent body scroll when mobile menu is open
    if (!isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  // Handle dropdown toggle for mobile
  const handleDropdownToggle = (index) => {
    if (activeDropdown === index) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(index);
    }
  };

  // Close mobile menu when window is resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        setActiveDropdown(null);
        document.body.style.overflow = "unset";
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Fixed Navbar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#3ab549] shadow-2xl backdrop-blur-md"
            : "bg-[#3ab549] shadow-lg"
        }`}
      >
        {/* Top notification bar */}
        <div className="bg-gradient-to-r from-green-800 via-green-700 to-green-800 text-white text-center py-2 px-4">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            {/* Left - Secure delivery */}
            <div className="hidden md:flex items-center space-x-2">
              <span className="text-xs font-medium whitespace-nowrap">
                100% Secure delivery without contacting the courier
              </span>
            </div>

            {/* Center - Navigation links */}
            <div className="flex items-center space-x-4 text-xs sm:text-sm">
              <a href="/about" className="hover:text-green-200 transition">
                About
              </a>
              <a href="/order" className="hover:text-green-200 transition">
                Order Tracking
              </a>
              <a href="/blog" className="hover:text-green-200 transition">
                Blog
              </a>
              <a href="/contact" className="hover:text-green-200 transition">
                Contact
              </a>
            </div>

            {/* Right - Social icons */}
            <div className="hidden md:flex items-center space-x-3">
              <a href="https://www.facebook.com/ipipasa/" className="hover:text-blue-500 transition">
                <FaFacebook size={16} />
              </a>
              <a href="https://www.youtube.com/@ipipasa.com.2717" className="hover:text-red-500 transition">
                <FaYoutube size={16} />
              </a>
              <a href="https://www.instagram.com/i_pipasa/?igshid=ZDdkNTZiNTM%3D" className="hover:text-purple-500 transition">
                <FaInstagram size={16} />
              </a>
              <a href="https://www.linkedin.com/in/i-pipasa-%E0%A6%86%E0%A6%87-%E0%A6%AA%E0%A6%BF%E0%A6%AA%E0%A6%BE%E0%A6%B8%E0%A6%BE-%E0%A6%95%E0%A6%AE-896027195/" className="hover:text-sky-500 transition">
                <FaLinkedin size={16} />
              </a>
              <a href="https://x.com/IPipasa?t=i4rYjG1he9sFnBY2b91mgg&s=09" className="hover:text-black transition">
                <FaTwitter size={16} />
              </a>
              <a href="https://www.tiktok.com/@ipipasa" className="hover:text-gray-900 transition">
                <FaTiktok size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="bg-[#3ab549] backdrop-blur-md border-b border-green-400/20">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
              {/* Left Side - Mobile Menu & Logo */}
              <div className="flex items-center space-x-2 lg:space-x-4">
                {/* Mobile Menu Button */}
                <button
                  onClick={handleMobileMenuToggle}
                  className="lg:hidden p-2 text-white hover:text-green-200 hover:bg-white/10 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/20 active:scale-95"
                  aria-label="Toggle mobile menu"
                >
                  {isMobileMenuOpen ? (
                    <FiX className="w-5 h-5 transform transition-transform duration-300" />
                  ) : (
                    <FiMenu className="w-5 h-5" />
                  )}
                </button>

                {/* Logo */}
                <div className="flex-shrink-0">
                  <Link to={"/"} className="relative group cursor-pointer">
                    <div className="h-8 sm:h-10 lg:h-12 w-auto flex items-center justify-center transform hover:scale-105 transition-all duration-300">
                      <img
                        src="https://i.ibb.co/cKjp0G9b/Untitled-design-2.png"
                        alt="Islamic Book Logo"
                        className="h-full w-auto object-contain max-w-none"
                      />
                    </div>
                  </Link>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
                  {categories.slice(0, 6).map((category, index) => {
                    const IconComponent = category.icon;
                    return (
                      <div
                        key={index}
                        className="relative group"
                        ref={(el) => (dropdownRefs.current[index] = el)}
                      >
                        <Link
                          to={category.path}
                          className="px-3 xl:px-4 py-2 text-sm font-medium text-white hover:text-green-200 transition-all duration-300 flex items-center space-x-2 rounded-lg hover:bg-white/10 backdrop-blur-sm border border-transparent hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-white/20"
                          onMouseEnter={() => setActiveDropdown(index)}
                          onClick={() => setActiveDropdown(null)}
                        >
                          <div
                            className={`p-1.5 rounded-lg bg-white/10 transition-all duration-300 ${
                              activeDropdown === index
                                ? "bg-white/20 scale-110"
                                : ""
                            }`}
                          >
                            <IconComponent
                              className={`w-4 h-4 ${category.color} transition-all duration-300`}
                            />
                          </div>
                          <span className="font-semibold tracking-wide">
                            {category.name}
                          </span>
                          <FiChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              activeDropdown === index ? "rotate-180" : ""
                            }`}
                          />
                        </Link>

                        {/* Desktop Dropdown */}
                        {activeDropdown === index && (
                          <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 transform opacity-0 scale-95 animate-dropdown max-h-96 overflow-y-auto custom-scrollbar">
                            <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                              <div className="flex items-center space-x-2">
                                <IconComponent
                                  className={`w-5 h-5 ${category.color}`}
                                />
                                <h3 className="font-semibold text-gray-800">
                                  {category.name}
                                </h3>
                              </div>
                            </div>
                            <div className="py-1">
                              {category?.subcategories?.map((sub, subIndex) => (
                                <Link
                                  key={subIndex}
                                  to={sub.path}
                                  className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-700 transition-all duration-200 hover:pl-6 group border-b border-gray-50/50 last:border-b-0"
                                  onClick={() => setActiveDropdown(null)}
                                >
                                  <div className="flex items-center space-x-2">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"></span>
                                    <span className="truncate">{sub.name}</span>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Side Icons */}
              <div className="flex items-center space-x-1 sm:space-x-2">
                {/* Search Container */}
        <div className="relative" ref={searchContainerRef}>
          {isSearchOpen ? (
            <form 
              onSubmit={handleSearchSubmit}
              className="absolute right-0 -top-3 bg-white rounded-3xl shadow-lg overflow-hidden z-50"
            >
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={toggleSearch}
                  className="p-2 text-gray-500 hover:text-green-600 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search books..."
                  className="py-2 px-2 w-64 outline-none text-gray-700"
                />
                <button
                  type="submit"
                  className="p-2 m-1 bg-green-500 rounded-r-3xl text-white hover:bg-green-600 transition-colors"
                >
                  <Search className="w-5 h-5" />
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={toggleSearch}
              className="p-2 text-white hover:text-green-200 hover:bg-white/10 rounded-lg transition-all duration-200 transform hover:scale-105 relative focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
              
            </button>
          )}
        </div>
                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="p-2 text-white hover:text-green-200 hover:bg-white/10 rounded-lg transition-all duration-200 transform hover:scale-105 relative focus:outline-none focus:ring-2 focus:ring-white/20"
                    aria-label="User menu"
                  >
                    <FiUser className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
                  </button>

                  {/* User Dropdown */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 transform opacity-0 scale-95 animate-dropdown">
                      <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-green-50 to-emerald-50">
                        <p className="text-sm font-semibold text-green-700">
                          আপনার একাউন্ট
                        </p>
                        <p className="text-xs text-gray-600 mt-1">
                          লগইন করুন বা নতুন একাউন্ট তৈরি করুন
                        </p>
                      </div>
                      <div className="py-1">
                        <div className="border-b border-green-400 mt-1 pt-1">
                          <Link
                            to="/profile"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-red-50 hover:text-pink-700 transition-all duration-200 group"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <User2Icon className="w-4 h-4 text-pink-600 group-hover:text-pink-700 flex-shrink-0" />
                            <span>My Profile</span>
                          </Link>
                        </div>
                        <Link
                          to="/login"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-700 transition-all duration-200 group"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors flex-shrink-0">
                            <FiLogIn className="w-4 h-4 text-green-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="font-medium block">লগইন করুন</span>
                            <p className="text-xs text-gray-500 truncate">
                              বিদ্যমান একাউন্টে প্রবেশ করুন
                            </p>
                          </div>
                        </Link>
                        <Link
                          to="/register"
                          className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 hover:text-blue-700 transition-all duration-200 group"
                          onClick={() => setIsUserMenuOpen(false)}
                        >
                          <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors flex-shrink-0">
                            <FiUserPlus className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <span className="font-medium block">
                              সাইন আপ করুন
                            </span>
                            <p className="text-xs text-gray-500 truncate">
                              নতুন একাউন্ট তৈরি করুন
                            </p>
                          </div>
                        </Link>
                        <div className="border-t border-gray-100 mt-1 pt-1">
                          <Link
                            to="/bookmark"
                            className="flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-red-50 hover:text-pink-700 transition-all duration-200 group"
                            onClick={() => setIsUserMenuOpen(false)}
                          >
                            <FiHeart className="w-4 h-4 text-pink-600 group-hover:text-pink-700 flex-shrink-0" />
                            <span>পছন্দের তালিকা</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Cart Icon */}
                <div className="relative">
                  <Link to={"/cart"}>
                    <button
                      className="p-2 text-white hover:text-green-200 hover:bg-white/10 rounded-lg transition-all duration-200 transform hover:scale-105 relative focus:outline-none focus:ring-2 focus:ring-white/20"
                      aria-label="Shopping cart"
                    >
                      <FiShoppingCart className="w-5 h-5" />
                      {cartCount > 0 && (
                        <span className="absolute -top-1 -right-1 bg-gradient-to-r from-orange-400 to-red-400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold shadow-lg animate-bounce min-w-5">
                          {cartCount > 99 ? "99+" : cartCount}
                        </span>
                      )}
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
              isMobileMenuOpen
                ? "max-h-screen opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-gradient-to-b from-green-600 to-green-700 border-t border-green-400/30 shadow-inner">
              <div className="px-3 py-3 space-y-1 max-h-80 overflow-y-auto custom-scrollbar">
                {categories.map((category, index) => {
                  const IconComponent = category.icon;
                  const isActive = activeDropdown === index;
                  return (
                    <div
                      key={index}
                      className="border-b border-green-400/20 last:border-b-0"
                    >
                      <Link
                        to={category.path}
                        onClick={(e) => {
                          e.preventDefault();
                          handleDropdownToggle(index);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-white hover:text-green-200 hover:bg-white/10 transition-all duration-300 rounded-lg focus:outline-none focus:bg-white/10 active:scale-95 ${
                          isActive ? "bg-white/10 text-green-200" : ""
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-1.5 rounded-lg transition-all duration-300 ${
                              isActive ? "bg-white/20 scale-110" : "bg-white/10"
                            }`}
                          >
                            <IconComponent className="w-4 h-4 flex-shrink-0" />
                          </div>
                          <span className="truncate">{category.name}</span>
                        </div>
                        <FiChevronRight
                          className={`w-4 h-4 transition-transform duration-300 flex-shrink-0 ${
                            isActive ? "rotate-90" : ""
                          }`}
                        />
                      </Link>

                      {/* Mobile Dropdown */}
                      <div
                        className={`overflow-hidden transition-all duration-500 ease-in-out ${
                          isActive
                            ? "max-h-96 opacity-100"
                            : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pl-6 pr-2 pb-2 space-y-1 max-h-60 overflow-y-auto custom-scrollbar">
                          {category?.subcategories?.map((sub, subIndex) => (
                            <Link
                              key={subIndex}
                              to={sub.path}
                              className="block px-4 py-2.5 text-sm text-green-100 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200 hover:translate-x-1 group"
                              onClick={() => {
                                setIsMobileMenuOpen(false);
                                setActiveDropdown(null);
                              }}
                            >
                              <div className="flex items-center space-x-2">
                                <span className="w-1.5 h-1.5 bg-green-300 rounded-full flex-shrink-0 transition-all duration-200 group-hover:scale-125 group-hover:bg-white"></span>
                                <span className="truncate">{sub.name}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Spacer to prevent content from being hidden behind fixed navbar */}
      <div className="h-20 sm:h-[5.5rem] lg:h-24"></div>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => {
            setIsMobileMenuOpen(false);
            setActiveDropdown(null);
            document.body.style.overflow = "unset";
          }}
        />
      )}

      <style jsx>{`
        @keyframes dropdown {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-dropdown {
          animation: dropdown 0.2s ease-out forwards;
        }

        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(16, 185, 129, 0.6) rgba(243, 244, 246, 0.3);
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }

        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(243, 244, 246, 0.3);
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(16, 185, 129, 0.6);
          border-radius: 2px;
        }

        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(16, 185, 129, 0.8);
        }
      `}</style>
    </>
  );
};

export default Navbar;
