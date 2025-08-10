import React from 'react';
import { Bookmark, Star, ShoppingCart, Heart, Eye, ChevronLeft, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookmarkPage = () => {
  // Sample bookmarked items data
  const bookmarkedItems = [
    {
      id: 1,
      title: "তাফসীরে ইবনে কাসীর",
      author: "ইমাম ইবনে কাসীর",
      originalPrice: 1500,
      discountPrice: 1200,
      discount: 20,
      rating: 4.9,
      reviews: 245,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "তাফসীর",
      inStock: true
    },
    {
      id: 2,
      title: "সহীহ বুখারী শরীফ",
      author: "ইমাম বুখারী (রহ.)",
      originalPrice: 2200,
      discountPrice: 1800,
      discount: 18,
      rating: 4.8,
      reviews: 189,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "হাদীস",
      inStock: true
    },
    {
      id: 3,
      title: "রিয়াদুস সালেহীন",
      author: "ইমাম নববী (রহ.)",
      originalPrice: 800,
      discountPrice: 650,
      discount: 19,
      rating: 4.7,
      reviews: 156,
      image: "https://d1jpltibqvso3j.cloudfront.net/images/product/16000/15061/250X360/15061.png",
      category: "আখলাক",
      inStock: false
    }
  ];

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
    <div className="w-full py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 relative">
            <Bookmark className="inline mr-2 text-[#3AB549]" size={32} />
            আপনার বুকমার্ক করা বই
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#3AB549] rounded-full"></div>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            আপনি যে বইগুলো পরে পড়ার জন্য সংরক্ষণ করেছেন
          </p>
        </div>

        {/* Bookmarked Items */}
        {bookmarkedItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedItems.map((item) => (
              <div 
                key={item.id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group/card"
              >
                {/* Book Image Container */}
                <div className="relative overflow-hidden bg-gradient-to-br from-[#3AB549]/5 to-[#3AB549]/10 p-6">
                  {!item.inStock && (
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        স্টকে নেই
                      </span>
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4 z-10 flex gap-2">
                    <button className="bg-white text-gray-700 p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 shadow-sm">
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="relative group/image">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-56 object-contain mx-auto rounded-lg transition-transform duration-300"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-[#3AB549]/20 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 opacity-0 group-hover/card:opacity-100">
                      <Link to={`/book-details/${item.id}`}>
                        <button className="bg-white text-[#3AB549] p-3 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                          <Eye size={20} />
                        </button>
                      </Link>
                      <button className="bg-white text-[#3AB549] p-3 rounded-full hover:bg-[#3AB549] hover:text-white transition-colors duration-200 transform hover:scale-110">
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Book Details */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 group-hover/card:text-[#3AB549] transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-3 text-sm">
                    লেখক: {item.author}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex gap-1">
                      {renderStars(item.rating)}
                    </div>
                    <span className="text-sm text-gray-600">
                      {item.rating} ({item.reviews} রিভিউ)
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-[#3AB549]">
                        ৳{item.discountPrice.toLocaleString()}
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        ৳{item.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <span className="bg-[#3AB549]/10 text-[#3AB549] px-2 py-1 rounded text-sm font-medium">
                      -{item.discount}%
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button 
                      className={`flex-1 bg-[#3AB549] hover:bg-[#2d9639] text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                        !item.inStock ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                      disabled={!item.inStock}
                    >
                      <ShoppingCart size={18} />
                      কার্টে যোগ করুন
                    </button>
                    <Link 
                      to={`/book-details/${item.id}`}
                      className="flex-1 bg-white border border-[#3AB549] text-[#3AB549] hover:bg-[#3AB549]/5 py-2 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      বিস্তারিত দেখুন
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
            <Bookmark className="mx-auto text-gray-300" size={48} />
            <h3 className="text-xl font-semibold text-gray-700 mt-4">আপনার বুকমার্ক তালিকা খালি</h3>
            <p className="text-gray-500 mt-2 mb-6">আপনি এখনো কোন বই বুকমার্ক করেননি</p>
            <Link 
              to="/all-books" 
              className="inline-flex items-center bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-3 rounded-lg font-medium transition-colors duration-300"
            >
              বই ব্রাউজ করুন
            </Link>
          </div>
        )}

        {/* Back to Shopping Link */}
        {bookmarkedItems.length > 0 && (
          <div className="mt-12 text-center">
            <Link 
              to="/all-books" 
              className="inline-flex items-center text-[#3AB549] hover:text-[#2d9639] transition-colors font-medium"
            >
              <ChevronLeft size={18} className="mr-1" />
              আরও বই ব্রাউজ করুন
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out;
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

export default BookmarkPage;