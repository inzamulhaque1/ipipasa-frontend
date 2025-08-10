import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaSpinner, FaBook, FaArrowLeft } from "react-icons/fa";

const TranslatorsBooks = () => {
  const { id } = useParams();
  const [translatorData, setTranslatorData] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const baseURL = import.meta.env.VITE_BASE_API_URL || "https://demo.ipipasa.com/api/";

  const baseImageURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${baseURL}translators/${id}`);
        
        if (!response.data.success) {
          throw new Error("Failed to fetch translator data");
        }

        setTranslatorData(response.data);
        setProducts(response.data.products || []);
        setError(null);
      } catch (err) {
        setError(err.message || "An error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, baseURL]);

  // Function to handle image loading errors
  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = "/default-book.jpg";
    e.target.className = "w-full h-full object-contain"; // Change to contain for fallback image
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FaSpinner className="animate-spin text-4xl text-[#3AB549] mx-auto mb-4" />
          <p className="text-xl font-medium text-gray-700">অনুবাদকের বই লোড হচ্ছে...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-md">
          <h2 className="text-2xl font-bold text-red-600 mb-4">ত্রুটি ঘটেছে</h2>
          <p className="text-gray-700 mb-4">{error}</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => window.location.reload()}
              className="bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-2 rounded-lg font-medium"
            >
              পুনরায় চেষ্টা করুন
            </button>
            <Link
              to="/translators"
              className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-medium"
            >
              <FaArrowLeft /> অনুবাদক তালিকায় ফিরে যান
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!translatorData || products.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-md">
          <div className="w-16 h-16 mx-auto bg-[#3AB549]/10 rounded-full flex items-center justify-center mb-4">
            <FaBook className="text-[#3AB549] text-2xl" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">কোন বই পাওয়া যায়নি</h2>
          <p className="text-gray-600 mb-6">
            {translatorData?.translator?.name
              ? `${translatorData.translator.name}-এর কোনো বই আমাদের সংগ্রহে নেই`
              : "এই অনুবাদকের কোনো বই পাওয়া যায়নি"}
          </p>
          <Link
            to="/translators"
            className="inline-flex items-center gap-2 bg-[#3AB549] hover:bg-[#2d9639] text-white px-6 py-2 rounded-lg font-medium"
          >
            <FaArrowLeft /> অনুবাদক তালিকায় ফিরে যান
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Translator Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center mb-8">
        {translatorData.translator?.icon && (
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <img
              src={`${baseImageURL}${translatorData.translator.icon}`}
              alt={translatorData.translator.name}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          </div>
        )}
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {translatorData.translator?.name || "অনুবাদক"}-এর বইসমূহ
          </h1>
          <p className="text-gray-600 mt-2">
            মোট {products.length} টি বই পাওয়া গেছে
          </p>
        </div>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow duration-300"
          >
            {/* Book Cover */}
            <div className="relative h-64 bg-gray-100 overflow-hidden">
              <img
                src={
                  book.product_image?.[0]?.image
                    ? `${baseImageURL}images/products/medium_image/${book.product_image[0].image}`
                    : "https://img.freepik.com/premium-vector/no-photo-available-vector-icon-default-image-symbol-picture-coming-soon-web-site-mobile-app_87543-18055.jpg"
                }
                alt={book.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={handleImageError}
                loading="lazy"
              />
              {book.category?.name && (
                <span className="absolute top-3 left-3 bg-[#3AB549] text-white px-2 py-1 rounded-full text-xs font-bold">
                  {book.category.name}
                </span>
              )}
            </div>

            {/* Book Info */}
            <div className="p-5">
              <h2 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                {book.name}
              </h2>
              <p className="text-gray-500 text-sm mb-3 line-clamp-3">
                {book.short_description}
              </p>
              <div className="flex justify-between items-center">
                <Link
                  to={`/${book.id}`}
                  className="bg-[#3AB549]/10 hover:bg-[#3AB549]/20 text-[#3AB549] px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  বিস্তারিত দেখুন
                </Link>
                {book.sales_price_aed && (
                  <span className="text-lg font-bold text-[#3AB549]">
                    {book.sales_price_aed} ৳
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranslatorsBooks;