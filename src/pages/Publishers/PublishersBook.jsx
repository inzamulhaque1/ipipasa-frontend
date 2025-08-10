import { Link, useParams } from 'react-router-dom';
import useAxios from '../../hooks/useAxios';

const PublishersBook = () => {
  const { id } = useParams();
  const { data, loading, error } = useAxios(`publishers/${id}`);
  
  // Get base URL for images
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  // Function to convert AED to BDT (assuming 1 AED = 22.5 BDT)
  const convertToBDT = (aed) => {
    const rate = 22.5;
    return Math.round(aed * rate);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-[#3AB549]"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-red-500 text-lg">ত্রুটি: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
        প্রকাশনীর বইসমূহ
      </h1>
      
      {data?.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {data.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
            >
              {/* Book Image */}
              <div className="relative h-48 bg-gray-100 flex items-center justify-center">
                {book.product_image?.length > 0 ? (
                  <img
                    src={`${baseURL}images/products/medium_image/${book.product_image[0].image}`}
                    alt={book.name}
                    className="w-full h-full object-contain p-4"
                    onError={(e) => {
                      e.target.src = '/placeholder-book.jpg';
                      e.target.className = 'w-full h-full object-cover';
                    }}
                  />
                ) : (
                  <div className="text-gray-400 text-center p-4">ছবি নেই</div>
                )}
                {book.discount_percentage && (
                  <span className="absolute top-2 right-2 bg-[#3AB549] text-white text-xs font-bold px-2 py-1 rounded-full">
                    {book.discount_percentage}% ছাড়
                  </span>
                )}
              </div>

              {/* Book Details */}
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                  {book.name}
                </h2>
                <p className="text-gray-600 text-sm mb-1">
                  <span className="font-medium">লেখক:</span> {book.brand?.name || 'অজানা'}
                </p>
                <p className="text-gray-600 text-sm mb-1">
                  <span className="font-medium">প্রকাশক:</span> {book.publisher?.name || 'অজানা'}
                </p>
                <p className="text-gray-600 text-sm mb-3">
                  <span className="font-medium">পৃষ্ঠা:</span> {book.no_of_page || 'N/A'}
                </p>

                {/* Price Section */}
                <div className="flex items-center mb-3">
                  <span className="text-lg font-bold text-[#3AB549]">
                    {book.sales_price_aed ? `${convertToBDT(book.sales_price_aed)} টাকা` : 'N/A'}
                  </span>
                  {book.discount_price && (
                    <span className="text-sm text-gray-500 line-through ml-2">
                      {convertToBDT(book.discount_price)} টাকা
                    </span>
                  )}
                </div>

                {/* Stock Status */}
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-sm font-medium ${book.stock_status === 'In_stock' ? 'text-[#3AB549]' : 'text-red-500'}`}>
                    {book.stock_status === 'In_stock' ? 'স্টকে আছে' : 'স্টকে নেই'}
                  </span>
                  {book.qty && book.qty > 0 && (
                    <span className="text-xs text-gray-500">
                      {book.qty} কপি পাওয়া যাচ্ছে
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-2">
                  <button className="flex-1 bg-[#3AB549] hover:bg-[#2e9a3d] text-white py-2 px-4 rounded text-sm font-medium transition-colors">
                    কার্টে যোগ করুন
                  </button>
                  <Link to={`/books/${book.id}`}>
                    <button className="flex-1 border border-[#3AB549] text-[#3AB549] hover:bg-gray-50 py-2 px-4 rounded text-sm font-medium transition-colors">
                      বিস্তারিত দেখুন
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">এই প্রকাশনীর কোনো বই পাওয়া যায়নি</p>
        </div>
      )}
    </div>
  );
};

export default PublishersBook;