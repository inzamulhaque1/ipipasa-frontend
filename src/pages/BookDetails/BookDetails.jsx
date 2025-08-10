import React, { useState } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Plus,
  Minus,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  MessageCircle,
  X,
  Download,
  ZoomIn,
  ZoomOut,
  BookOpen,
  Copy,
} from "lucide-react";
import useAxios from "../../hooks/useAxios";
import { useParams } from "react-router-dom";

const BookDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const { id } = useParams();
  const { data, loading, error } = useAxios(`product/${id}`);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading book details...</div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-red-600">
          Error loading book details: {error.message}
        </div>
      </div>
    );
  }

  // No data state
  if (!data) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-xl text-gray-600">Book not found</div>
      </div>
    );
  }

  // Calculate discounted price
  const originalPrice = parseFloat(data.sales_price_aed) || 0;
  const discountPercentage = parseFloat(data.discount_percentage) || 0;
  const discountedPrice =
    originalPrice - (originalPrice * discountPercentage) / 100;

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity((prev) => prev + 1);
    } else {
      setQuantity((prev) => Math.max(prev - 1, 1));
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        size={16}
        className={
          index < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }
      />
    ));
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const shareBook = (platform) => {
    const bookTitle = data.name;
    const bookUrl = window.location.href;
    const text = `Check out this book: ${bookTitle}`;

    switch (platform) {
      case "facebook":
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
            bookUrl
          )}`,
          "_blank"
        );
        break;
      case "twitter":
        window.open(
          `https://twitter.com/intent/tweet?text=${encodeURIComponent(
            text
          )}&url=${encodeURIComponent(bookUrl)}`,
          "_blank"
        );
        break;
      case "whatsapp":
        window.open(
          `https://wa.me/?text=${encodeURIComponent(`${text} ${bookUrl}`)}`,
          "_blank"
        );
        break;
      case "copy":
        navigator.clipboard.writeText(`${text} - ${bookUrl}`);
        alert("Link copied to clipboard!");
        break;
      default:
        break;
    }
    setShowShareOptions(false);
  };

  const addToCart = () => {
    alert(`${quantity} copy/copies of "${data.name}" added to cart!`);
  };

  // Strip HTML tags from description
  const stripHtml = (html) => {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header with logo and navigation */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-5">
            {/* Empty space for header content */}
          </div>
        </div>
      </div>

      {/* PDF Preview Modal */}
{/* PDF Preview Modal */}
{showPdfPreview && (
  <div className="fixed inset-0 bg-white/30 backdrop-blur-md flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-lg w-full max-w-4xl h-full max-h-[90vh] flex flex-col shadow-xl relative"> {/* Added relative positioning */}
      {/* Modal Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="text-lg font-semibold">{data.name} - প্রিভিউ</h3>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded transition-colors">
            <ZoomOut size={20} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded transition-colors">
            <ZoomIn size={20} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded transition-colors">
            <Download size={20} />
          </button>
          <button
            onClick={() => setShowPdfPreview(false)}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* PDF Content Area - Now with watermark */}
      <div className="flex-1 overflow-auto bg-gray-100 p-4 relative"> {/* Added relative positioning */}
        {/* Watermark - positioned absolutely over content */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20 z-10">
          <img 
            src="https://ipipasa.com/NewFrontAsset/img/logo.png" 
            alt="Watermark" 
            className="max-w-[50%] max-h-[50%] object-contain" 
          />
        </div>
        
        {/* Actual content */}
        <div className="bg-white shadow-lg mx-auto max-w-2xl p-8 relative z-0"> {/* Content below watermark */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              {data.name}
            </h1>
            <div
              dangerouslySetInnerHTML={{ __html: data.short_description }}
            />
          </div>
        </div>
      </div>

      {/* Modal Footer */}
      <div className="p-4 border-t bg-gray-50 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          পৃষ্ঠা ১-২ (মোট {data.no_of_page} পৃষ্ঠা)
        </div>
        <div className="flex gap-2">
          <button
            onClick={addToCart}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            সম্পূর্ণ বই কিনুন
          </button>
          <button
            onClick={() => setShowPdfPreview(false)}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left side - Book Image */}
          <div className="space-y-4 text-right">
            <button
              onClick={() => setShowPdfPreview(true)}
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium mb-4 transition-colors"
            >
              <BookOpen size={16} />
              একটু পড়ে দেখুন
            </button>

            {/* Main book image */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt={data.name}
                className="w-full max-w-md mx-auto rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
              />
              {/* Discount badge */}
              {data.discount_percentage && (
                <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
                  -{data.discount_percentage}%
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex justify-center gap-4 pt-2">
              <button
                onClick={toggleWishlist}
                className={`p-2 rounded-full ${
                  isWishlisted
                    ? "bg-red-100 text-red-500"
                    : "bg-gray-100 text-gray-600"
                } hover:bg-gray-200 transition-colors`}
              >
                <Heart
                  size={20}
                  className={isWishlisted ? "fill-current" : ""}
                />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowShareOptions(!showShareOptions)}
                  className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  <Share2 size={20} />
                </button>

                {showShareOptions && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 py-1">
                    <button
                      onClick={() => shareBook("facebook")}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <Facebook size={16} className="mr-2 text-blue-600" />
                      Facebook
                    </button>
                    <button
                      onClick={() => shareBook("twitter")}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <Twitter size={16} className="mr-2 text-blue-400" />
                      Twitter
                    </button>
                    <button
                      onClick={() => shareBook("whatsapp")}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <MessageCircle
                        size={16}
                        className="mr-2 text-green-500"
                      />
                      WhatsApp
                    </button>
                    <button
                      onClick={() => shareBook("copy")}
                      className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left"
                    >
                      <Copy size={16} className="mr-2 text-gray-500" />
                      Copy Link
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right side - Book Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {data.name}
              </h1>

              {data.author_name && (
                <p className="text-lg text-gray-600 mb-4">
                  <span className="font-semibold">Author:</span>{" "}
                  {data.author_name}
                </p>
              )}

              {data.translator_id && (
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Translator:</span> সূফী
                  মুহাম্মদ ইকবাল হোসেন কাদেরী
                </p>
              )}

              {data.publisher_id && (
                <p className="text-gray-600 mb-2">
                  <span className="font-semibold">Publisher:</span> ইসলামিক
                  ফাউন্ডেশন
                </p>
              )}

              <p className="text-gray-600 mb-2">
                <span className="font-semibold">Category:</span> ইসলামিক
              </p>

              {data.no_of_page && (
                <p className="text-gray-600 mb-4">
                  <span className="font-semibold">Pages:</span>{" "}
                  {data.no_of_page}
                </p>
              )}

              <div className="flex items-center gap-2">
                <div className="text-2xl font-bold text-green-600">
                  ৳ {Math.round(discountedPrice)}
                </div>
                {data.discount_percentage && (
                  <div className="text-lg text-gray-500 line-through">
                    ৳ {data.sales_price_aed}
                  </div>
                )}
              </div>

              {data.short_description && (
                <div className="text-gray-700 mb-6 leading-relaxed">
                  <div
                    dangerouslySetInnerHTML={{ __html: data.short_description }}
                  />
                </div>
              )}

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1">
                  {renderStars(data.average_rating || 0)}
                </div>
                <span className="text-sm text-gray-600">
                  ({data.total_ratings || 0} reviews)
                </span>
              </div>
            </div>

            {/* Stock Status */}
            <div className="mb-4">
              <span
                className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                  data.stock_status === "In_stock"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {data.stock_status === "In_stock" ? "In Stock" : "Out of Stock"}
                {data.qty && ` (${data.qty} available)`}
              </span>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded">
                  <button
                    onClick={() => handleQuantityChange("decrease")}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange("increase")}
                    className="p-2 hover:bg-gray-100 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <select className="border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent">
                  <option value={data.tax}>{data.tax || "Hardcover"}</option>
                  <option>Paperback</option>
                  <option>PDF</option>
                </select>
              </div>

              <button
                onClick={addToCart}
                disabled={data.stock_status !== "In_stock"}
                className={`w-full py-3 px-6 rounded font-semibold flex items-center justify-center gap-2 transition-colors shadow-md hover:shadow-lg ${
                  data.stock_status === "In_stock"
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-gray-400 text-gray-200 cursor-not-allowed"
                }`}
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              {/* Payment methods */}
              <div className="flex gap-2 items-center">
                <span className="text-sm text-gray-600">WE ACCEPT:</span>
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold shadow-sm">
                    VISA
                  </div>
                  <div className="w-12 h-5 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold shadow-sm">
                    AMEX
                  </div>
                  <div className="w-24 h-5 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold shadow-sm">
                    MASTERCAD
                  </div>
                  <div className="w-16 h-5 bg-black rounded text-white text-xs flex items-center justify-center font-bold shadow-sm">
                    ApplePay
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="flex gap-3">
              <button
                onClick={() => shareBook("facebook")}
                className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white cursor-pointer hover:bg-blue-700 transition-colors"
              >
                <Facebook size={16} />
              </button>
              <button className="w-8 h-8 bg-black rounded flex items-center justify-center text-white cursor-pointer hover:bg-gray-800 transition-colors">
                <span className="text-xs font-bold">G</span>
              </button>
              <button
                onClick={() => shareBook("twitter")}
                className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center text-white cursor-pointer hover:bg-blue-500 transition-colors"
              >
                <Twitter size={16} />
              </button>
              <button className="w-8 h-8 bg-pink-500 rounded flex items-center justify-center text-white cursor-pointer hover:bg-pink-600 transition-colors">
                <Instagram size={16} />
              </button>
              <button className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white cursor-pointer hover:bg-red-700 transition-colors">
                <Youtube size={16} />
              </button>
              <button
                onClick={() => shareBook("whatsapp")}
                className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white cursor-pointer hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <div className="border-b">
            <div className="flex gap-8">
              {["Description", "Specification", "Reviews"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-4 border-b-2 font-medium transition-colors ${
                    activeTab === tab
                      ? "border-green-600 text-green-600"
                      : "border-transparent text-gray-600 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="py-8">
            {activeTab === "Description" && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold">{data.name}</h3>
                <div
                  className="text-gray-700"
                  dangerouslySetInnerHTML={{ __html: data.description }}
                />

                {data.meta_description && (
                  <div className="mt-6">
                    <h4 className="font-semibold mb-2">
                      বই সম্পর্কে বিস্তারিত:
                    </h4>
                    <div
                      className="text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: data.meta_description,
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            {activeTab === "Specification" && (
              <div className="text-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">বইয়ের বিবরণ</h4>
                    <ul className="space-y-2">
                      <li className="flex">
                        <span className="font-medium w-32">SKU:</span>
                        <span>{data.sku}</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">Stock Status:</span>
                        <span>{data.stock_status}</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">Quantity:</span>
                        <span>{data.qty}</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">পৃষ্ঠা সংখ্যা:</span>
                        <span>{data.no_of_page}</span>
                      </li>
                      {data.isbn && (
                        <li className="flex">
                          <span className="font-medium w-32">ISBN:</span>
                          <span>{data.isbn}</span>
                        </li>
                      )}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">প্রাইসিং</h4>
                    <ul className="space-y-2">
                      <li className="flex">
                        <span className="font-medium w-32">মুদ্রিত মূল্য:</span>
                        <span>৳ {data.sales_price_aed}</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">ছাড়:</span>
                        <span>{data.discount_percentage}%</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">বিক্রয় মূল্য:</span>
                        <span>৳ {Math.round(discountedPrice)}</span>
                      </li>
                      <li className="flex">
                        <span className="font-medium w-32">বাইন্ডিং:</span>
                        <span>{data.tax}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Reviews" && (
              <div className="text-gray-700 space-y-6">
                {data.reviews && data.reviews.length > 0 ? (
                  data.reviews.map((review, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 border-b pb-6"
                    >
                      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                        {review.name
                          ? review.name.charAt(0).toUpperCase()
                          : "U"}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">
                            {review.name || "Anonymous"}
                          </h4>
                          <div className="flex gap-1">
                            {renderStars(review.rating || 0)}
                          </div>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">
                          {review.created_at}
                        </p>
                        <p className="text-gray-700">{review.comment}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">
                    No reviews yet. Be the first to review this book!
                  </p>
                )}

                <button className="px-4 py-2 border border-green-600 text-green-600 rounded hover:bg-green-50 transition-colors">
                  Write a Review
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-center text-green-600 mb-8">
            Related Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.related_products && data.related_products.length > 0 ? (
              data.related_products.map((product, index) => (
                <div
                  key={index}
                  className="border rounded-lg p-4 hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="relative mb-4 overflow-hidden">
                    <img
                      src={
                        product.image ||
                        "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                      }
                      alt={product.name}
                      className="w-full h-48 object-cover rounded group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.discount_percentage && (
                      <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-xs shadow-md">
                        -{product.discount_percentage}%
                      </div>
                    )}
                  </div>
                  <h3 className="font-semibold text-green-600 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {product.short_description
                      ? stripHtml(product.short_description).substring(0, 60) +
                        "..."
                      : "No description available"}
                  </p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-bold">
                      ৳{" "}
                      {product.sales_price_aed && product.discount_percentage
                        ? Math.round(
                            product.sales_price_aed -
                              (product.sales_price_aed *
                                product.discount_percentage) /
                                100
                          )
                        : product.sales_price_aed || "N/A"}
                    </span>
                    {product.discount_percentage && product.sales_price_aed && (
                      <span className="text-sm text-gray-500 line-through">
                        ৳ {product.sales_price_aed}
                      </span>
                    )}
                  </div>
                  <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition-colors">
                    Add to cart
                  </button>
                </div>
              ))
            ) : (
              <p className="col-span-4 text-center text-gray-500 py-8">
                No related products found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
