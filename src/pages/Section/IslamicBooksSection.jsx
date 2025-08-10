import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ShoppingCart,
  Heart,
  Eye,
} from "lucide-react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import useAxios from "../../hooks/useAxios";

// Loading Animation Component
const BookCardSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-pulse">
    <div className="relative bg-gray-200 p-6">
      <div className="absolute top-4 right-4 w-16 h-6 bg-gray-300 rounded-full"></div>
      <div className="absolute top-4 left-4 w-20 h-6 bg-gray-300 rounded-full"></div>
      <div className="w-full h-64 bg-gray-300 rounded-xl"></div>
    </div>
    <div className="p-6">
      <div className="h-6 bg-gray-300 rounded mb-2"></div>
      <div className="h-4 bg-gray-200 rounded mb-3 w-3/4"></div>
      <div className="flex items-center gap-2 mb-4">
        <div className="flex gap-1">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="w-3 h-3 bg-gray-300 rounded"></div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-6 bg-gray-300 rounded w-16"></div>
          <div className="h-5 bg-gray-200 rounded w-12"></div>
        </div>
      </div>
      <div className="w-full h-12 bg-gray-300 rounded-xl"></div>
    </div>
  </div>
);

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-16">
    <div className="relative">
      <div className="w-16 h-16 border-4 border-[#3AB549]/20 border-t-[#3AB549] rounded-full animate-spin"></div>
      <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-[#3AB549]/40 rounded-full animate-spin animate-reverse"></div>
    </div>
    <span className="ml-4 text-lg text-gray-600 font-medium">বই লোড হচ্ছে...</span>
  </div>
);

const IslamicBooksSection = () => {
  const [hoveredBook, setHoveredBook] = useState(null);
  const { data, loading, error } = useAxios("home");

  // Get base URL for images
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  const renderStars = (rating = 0) => {
    const numericRating = Number(rating) || 0;
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={14}
        className={
          index < Math.floor(numericRating)
            ? "fill-[#f59f00] text-[#f59f00]"
            : "text-gray-300"
        }
      />
    ));
  };

  // Error state
  if (error) {
    return (
      <div className="w-full py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-red-800 mb-2">
              কিছু সমস্যা হয়েছে
            </h3>
            <p className="text-red-600">
              বই লোড করতে সমস্যা হচ্ছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Loading state with skeleton
  if (loading) {
    return (
      <div className="w-full py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative">
              ইসলামিক বই সংগ্রহ
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#3AB549] rounded-full"></div>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              আমাদের বিশেষ সংগ্রহ থেকে উন্নত মানের ইসলামিক বই খুঁজে নিন
            </p>
          </div>

          <LoadingSpinner />

          {/* Skeleton Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-8">
            {[...Array(5)].map((_, index) => (
              <BookCardSkeleton key={index} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-16  overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative">
            ইসলামিক বই
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#3AB549] rounded-full"></div>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            আমাদের বিশেষ সংগ্রহ থেকে উন্নত মানের ইসলামিক বই খুঁজে নিন
          </p>
        </div>

        {/* Books Swiper Container */}
        <div className="relative">
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            freeMode={true}
            navigation={{
              nextEl: ".swiper-button-next-custom",
              prevEl: ".swiper-button-prev-custom",
            }}
            pagination={{
              clickable: true,
              dynamicBullets: true,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 28,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 32,
              },
            }}
            modules={[FreeMode, Navigation, Pagination]}
            className="books-swiper pb-12"
          >
            {data?.islamic_books?.length > 0 ? (
              <>
                {data.islamic_books.map((book, index) => {
                  // Safely access nested properties
                  const bookImage = book.product_image?.[0]?.image;
                  const categoryName = book.category?.name || "বিবিধ";
                  const bookRating = book.rating || 4; // Default rating if not available
                  
                  return (
                    <SwiperSlide key={book.id || index}>
                      <div
                        className=" rounded-2xl  transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 overflow-hidden group/card"
                        onMouseEnter={() => setHoveredBook(book.id)}
                        onMouseLeave={() => setHoveredBook(null)}
                        style={{
                          animationDelay: `${index * 100}ms`,
                        }}
                      >
                        {/* Book Image Container */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10 p-6">
                          {/* Discount Badge */}
                          {book.discount_percentage && (
                            <div className="absolute top-4 right-4 z-10">
                              <span className="bg-[#3AB549] text-white px-3 py-1 rounded-full text-sm font-semibold animate-pulse">
                                -{book.discount_percentage}%
                              </span>
                            </div>
                          )}

                          {/* Category Badge */}
                          <div className="absolute top-4 left-4 z-10">
                            <span className="bg-white text-[#3AB549] px-3 py-1 rounded-full text-sm font-medium border border-[#3AB549]/20">
                              {categoryName}
                            </span>
                          </div>

                          <div className="relative group/image">
                            {bookImage ? (
                              <img
                                src={`${baseURL}images/products/medium_image/${bookImage}`}
                                alt={book.name || "Islamic Book"}
                                className="w-full h-64 object-cover rounded-xl group-hover/card:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='%23374151'%3ENo Image%3C/text%3E%3C/svg%3E";
                                }}
                              />
                            ) : (
                              <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                                <span className="text-gray-500">No Image</span>
                              </div>
                            )}

                            {/* Hover Overlay */}
                            <div
                              className={`absolute inset-0 bg-[#3AB549]/20 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 ${
                                hoveredBook === book.id
                                  ? "opacity-100"
                                  : "opacity-0"
                              }`}
                            >
                              <Link to={`/${book.id}`}>
                                <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                                  <Eye size={20} />
                                </button>
                              </Link>
                              <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                                <Heart size={20} />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Book Details */}
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover/card:text-[#3AB549] transition-colors duration-300">
                            {book.name || "Untitled Book"}
                          </h3>

                          <p className="text-gray-600 mb-3 text-sm">
                            লেখক: {book.author_name || "অজানা"}
                          </p>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-4">
                            <div className="flex gap-1">
                              {renderStars(bookRating)}
                            </div>
                            <span className="text-sm text-gray-600">
                              ({bookRating})
                            </span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl font-bold text-[#3AB549]">
                                ৳{book.discount_price || book.sales_price || 0}
                              </span>
                              {book.discount_price && book.sales_price && book.discount_price !== book.sales_price && (
                                <span className="text-lg text-gray-500 line-through">
                                  ৳{book.sales_price}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Add to Cart Button */}
                          <button className="w-full bg-[#3AB549] hover:bg-[#2d9639] text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 group/button">
                            <ShoppingCart
                              size={18}
                              className="group-hover/button:animate-bounce"
                            />
                            কার্টে যোগ করুন
                          </button>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </>
            ) : (
              <div className="w-full text-center py-16">
                <div className="bg-gray-50 rounded-lg p-8">
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    কোন বই পাওয়া যায়নি
                  </h3>
                  <p className="text-gray-600">
                    এই মুহূর্তে কোন ইসলামিক বই উপলব্ধ নেই।
                  </p>
                </div>
              </div>
            )}
          </Swiper>

          {/* Custom Navigation Buttons - Only show if there are books */}
          {data?.islamic_books?.length > 0 && (
            <>
              <button className="swiper-button-prev-custom absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white hover:bg-[#3AB549] text-[#3AB549] hover:text-white w-12 h-12 rounded-full shadow-lg border-2 border-[#3AB549] transition-all duration-300 hover:scale-110 flex items-center justify-center">
                <ChevronLeft size={20} />
              </button>

              <button className="swiper-button-next-custom absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white hover:bg-[#3AB549] text-[#3AB549] hover:text-white w-12 h-12 rounded-full shadow-lg border-2 border-[#3AB549] transition-all duration-300 hover:scale-110 flex items-center justify-center">
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* View All Books Button - Only show if there are books */}
        {data?.islamic_books?.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/all-books"
              className="bg-transparent border-2 border-[#3AB549] text-[#3AB549] hover:bg-[#3AB549] hover:text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg inline-block"
            >
              সব বই দেখুন
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .books-swiper .swiper-pagination-bullet {
          background-color: #3ab549;
          opacity: 0.3;
        }

        .books-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          transform: scale(1.2);
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
        }

        .animate-reverse {
          animation-direction: reverse;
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

export default IslamicBooksSection;