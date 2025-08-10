/* eslint-disable no-unused-vars */
import React, { useState, } from 'react';
import { Star, ShoppingCart, Heart, Eye, Sparkles, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const ShopSection = () => {
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const { data, loading, error } = useAxios("home");
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  // Product data formatter
  const formatProductData = (products) => {
    return products?.map(product => ({
      ...product,
      price: product.sales_price ? parseInt(product.sales_price) : 0,
      image: product.image ? `${baseURL}images/products/medium_image/${product.image}` : getPlaceholderImage(),
      isNew: product.is_new || false,
      isPopular: product.is_popular || false
    }));
  };

  const getPlaceholderImage = () => {
    return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f3f4f6'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='%23374151'%3ENo Image%3C/text%3E%3C/svg%3E";
  };


  if (loading) {
    return (
      <div className="w-full py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#3AB549]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex justify-center items-center">
        <div className="text-center">
          <h3 className="text-xl font-medium text-red-600">Error loading products</h3>
          <p className="text-gray-600 mt-2">{error.message}</p>
        </div>
      </div>
    );
  }

  const formattedProducts = formatProductData(data?.sunnah_shop);

  return (
    <div className="w-full py-20 bg-gradient-to-br from-slate-50 via-white to-emerald-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#3AB549]/5 rounded-full animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#3AB549]/10 rounded-full animate-float-reverse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-800 via-[#3AB549] to-gray-800 mb-6">
            সুন্নাহ্ শপ
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            রাসূল (সা.) এর সুন্নাহ্ অনুযায়ী পবিত্র পণ্য সংগ্রহ করুন
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {formattedProducts?.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden h-60 bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.target.src = getPlaceholderImage();
                  }}
                />
                
                {/* Product Actions */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent transition-all duration-300 flex items-end justify-center pb-4 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="flex gap-3">
                    <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-all duration-300 shadow-md">
                      <Eye size={18} />
                    </button>
                    <button className="bg-white text-[#3AB549] p-2 rounded-full hover:bg-[#3AB549] hover:text-white transition-all duration-300 shadow-md">
                      <Heart size={18} />
                    </button>
                  </div>
                </div>

                {/* Category Badge */}
                {product.category_id && (
                  <div className="absolute top-3 left-3 bg-white/90 text-[#3AB549] px-2 py-1 rounded-md text-xs font-medium">
                    {product.category_id}
                  </div>
                )}
              </div>

              {/* Product Details */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.slug?.replace(/<[^>]*>/g, '')}
                </p>



                {/* Price */}
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-[#3AB549]">
                    ৳{product.price}
                  </span>
                  <button className="bg-[#3AB549] hover:bg-[#2d9639] text-white p-2 rounded-lg transition-all">
                    <ShoppingCart size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to="sunna-shop">
            <button className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-8 py-3 rounded-lg font-medium transition-all flex items-center gap-2 mx-auto">
              <Gift size={18} />
              সব পণ্য দেখুন
            </button>
          </Link>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(20px) rotate(-5deg); }
        }
        
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 8s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default ShopSection;