import React, { useState } from "react";
import {
  BookOpen,
  Star,
  Users,
  Heart,
  Gift,
  Crown,
  ChevronRight,
  Sparkles,
  Award,
  Package,
} from "lucide-react";
import { Link } from "react-router-dom";
import useAxios from "../../hooks/useAxios";

const IslamicCategoriesSection = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const { data, loading, error } = useAxios("home");

  // Get base URL for images
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  // Default icons for categories that don't have Lucide icons
  const defaultIcons = {
    ইসলামিক: BookOpen,
    "প্রিয় নবীজি-ﷺ": Heart,
    "নবী রাসূল, সাহাবী ও ইসলামিক মনীষীদের জীবনীগ্রন্থ": Users,
    "দা'ওয়াতে ইসলামী": Award,
    "আহলে সুন্নাহ্ ওয়াল জামাত": Crown,
    "স্পেশাল প্যাকেজ অফার": Gift,
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading categories</div>;

  return (
    <div className="w-full py-16 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-[#3AB549]/10 text-[#3AB549] px-6 py-2 rounded-full text-sm font-semibold mb-4">
            <Sparkles size={16} />
            বিশেষ ক্যাটাগরি সমূহ
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative">
            ক্যাটাগরি সমূহ
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-[#3AB549] to-emerald-400 rounded-full"></div>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            আমাদের বিশেষভাবে সংগৃহীত বইয়ের বিভিন্ন ক্যাটাগরি থেকে আপনার
            পছন্দের বই খুঁজে নিন
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data?.popular_category?.map((category, index) => {
            // Use default icon if the icon is a path, otherwise use the Lucide icon
            const IconComponent = category.icon?.startsWith("images/")
              ? defaultIcons[category.name] || BookOpen
              : BookOpen; // fallback

            return (
              <div
                key={category.id}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-2 border-gray-200 hover:border-[#3AB549] overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                style={{
                  animationDelay: `${index * 150}ms`,
                }}
              >
                {/* Background Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative z-10 p-6 h-full flex flex-col justify-between">
                  <div>
                    {category.icon?.startsWith("images/") ? (
                      <div className="w-16 h-16 bg-gradient-to-br from-[#3AB549] to-[#2d9639] rounded-2xl flex items-center justify-center mb-6 shadow-lg overflow-hidden">
                        <img
                          src={`${baseURL}${category.icon}`}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 bg-gradient-to-br from-[#3AB549] to-[#2d9639] rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                        <IconComponent size={28} className="text-white" />
                      </div>
                    )}

                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-[#3AB549] transition-colors duration-300">
                      {category.name}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  {/* Explore Button */}
                  <Link to={"all-books"}>
                    <button className="w-full bg-white border-2 border-[#3AB549]/30 text-[#3AB549] py-3 px-4 rounded-xl font-semibold text-sm transition-all duration-300 transform hover:scale-105 hover:shadow-lg group-hover:bg-[#3AB549] group-hover:text-white group-hover:border-[#3AB549] flex items-center justify-center gap-2">
                      <BookOpen size={16} />
                      এক্সপ্লোর করুন
                    </button>
                  </Link>
                </div>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent bg-gradient-to-br from-[#3AB549]/10 to-[#3AB549]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                {/* Floating Elements */}
                <div className="absolute top-2 left-2 w-2 h-2 bg-[#3AB549]/30 rounded-full animate-ping"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-[#3AB549]/40 rounded-full animate-pulse"></div>
                <div className="absolute top-1/2 right-2 w-1.5 h-1.5 bg-[#3AB549]/20 rounded-full animate-bounce"></div>

                {/* Special Effect for Hovered Card */}
                {hoveredCategory === category.id && (
                  <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-4 left-4 w-3 h-3 bg-[#3AB549]/60 rounded-full animate-ping"></div>
                    <div className="absolute bottom-6 right-6 w-2 h-2 bg-[#3AB549]/40 rounded-full animate-pulse delay-300"></div>
                    <div className="absolute top-1/3 left-1/2 w-1 h-1 bg-[#3AB549]/50 rounded-full animate-bounce delay-500"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        
      </div>
    </div>
  );
};

export default IslamicCategoriesSection;
