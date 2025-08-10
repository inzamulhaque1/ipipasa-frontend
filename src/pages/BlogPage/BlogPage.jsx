/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useMemo } from 'react';
import { Search, BookOpen, Grid, List, Share2, Heart } from 'lucide-react';
import useAxios from '../../hooks/useAxios';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');

  const { data, loading, error } = useAxios("blogs");

  // Base URL for images
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";

  // Process dynamic blog posts
  const blogPosts = useMemo(() => {
    if (!data) return [];
    return data.map(post => ({
      id: post.id,
      title: post.title,
      excerpt: post.meta_description || 'No description available',
      category: post.category_id, // Placeholder: Replace with actual category name if available
      date: new Date(post.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }),
      image: `${baseURL}${post.image}`,
      readTime: post.body ? `${Math.ceil(post.body.length / 200)} min` : '1 min'
    }));
  }, [data]);


  // Filter and sort posts
  const filteredAndSortedPosts = useMemo(() => {
    let filtered = blogPosts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           post.category.toString().toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.date) - new Date(a.date);
        case 'oldest':
          return new Date(a.date) - new Date(b.date);
        default:
          return 0;
      }
    });

    return filtered;
  }, [blogPosts, searchTerm, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-2xl text-red-600">Error: {error.message}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 mt-7">
      {/* Header */}
      <header className="bg-white shadow-lg border-b-4 border-[#3ab549]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-[#3ab549] p-3 rounded-xl">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">আই পিপাসা ব্লগ</h1>
                <p className="text-gray-600">জ্ঞানের সাগরে অন্বেষণ</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#3ab549]">{blogPosts.length}</div>
                <div className="text-sm text-gray-600">মোট পোস্ট</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search and Sort Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8 border-t-4 border-[#3ab549]">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="পোস্ট খুঁজুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:border-[#3ab549] focus:ring-2 focus:ring-[#3ab549]/20 text-lg transition-all duration-300"
            />
          </div>

          {/* View Mode and Sort */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-[#3ab549] text-white' : 'text-gray-600 hover:text-[#3ab549]'}`}
              >
                <Grid className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-[#3ab549] text-white' : 'text-gray-600 hover:text-[#3ab549]'}`}
              >
                <List className="h-5 w-5" />
              </button>
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#3ab549] focus:ring-2 focus:ring-[#3ab549]/20 bg-white"
            >
              <option value="newest">নতুন প্রথম</option>
              <option value="oldest">পুরাতন প্রথম</option>
            </select>
          </div>

          {/* Results Count */}
          <div className="mt-4 text-gray-600">
            <span className="font-semibold text-[#3ab549]">{filteredAndSortedPosts.length}</span> টি পোস্ট পাওয়া গেছে
          </div>
        </div>

        {/* Blog Posts */}
        {filteredAndSortedPosts.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-2xl shadow-xl p-12">
              <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">কোন পোস্ট পাওয়া যায়নি</h3>
              <p className="text-gray-500">অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন</p>
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" 
            : "space-y-6"
          }>
            {filteredAndSortedPosts.map((post) => (
              <article
                key={post.id}
                className={`bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border-l-4 border-[#3ab549] group ${
                  viewMode === 'list' ? 'flex flex-col md:flex-row' : 'flex flex-col'
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-80 md:flex-shrink-0' : ''}`}>
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#3ab549] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-6 flex flex-col flex-1 ${viewMode === 'list' ? 'md:flex-1' : ''}`}>
                  <div className="text-sm text-gray-500 mb-3">{post.date}</div>
                  <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#3ab549] transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                  <div className="flex justify-end space-x-2 mt-auto">
                    <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-[#3ab549] hover:text-white transition-all duration-300">
                      <Heart className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-[#3ab549] hover:text-white transition-all duration-300">
                      <Share2 className="h-4 w-4" />
                    </button>
                    <Link to={`/blog/${post.id}`}>
                    <button className="bg-[#3ab549] text-white px-4 py-2 rounded-full hover:bg-[#329f42] transition-all duration-300 transform hover:scale-105">
                      পড়ুন
                    </button></Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {filteredAndSortedPosts.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-[#3ab549] text-white px-8 py-4 rounded-xl hover:bg-[#329f42] transition-all duration-300 transform hover:scale-105 shadow-lg">
              আরো পোস্ট লোড করুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default BlogPage;