/* eslint-disable no-unused-vars */
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Facebook, Twitter, Linkedin, Link, Calendar, Clock } from 'lucide-react';
import useAxios from '../../hooks/useAxios';

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useAxios(`blog-details/${id}`);
  
  // Base URL for images
  const baseURL = import.meta.env.VITE_BASE_URL || "https://ipipasa.com/";
  
  // Share functionality
  const shareUrl = window.location.href;
  const shareTitle = data?.title || 'Check out this blog post';
  
  const handleShare = async (platform) => {
    const url = encodeURIComponent(shareUrl);
    const title = encodeURIComponent(shareTitle);
    const text = encodeURIComponent(data?.meta_description || shareTitle);
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
        break;
      case 'copy':
        try {
          await navigator.clipboard.writeText(shareUrl);
          alert('Link copied to clipboard!');
        } catch (err) {
          // Fallback for older browsers
          const textArea = document.createElement('textarea');
          textArea.value = shareUrl;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          alert('Link copied to clipboard!');
        }
        break;
      case 'native':
        if (navigator.share) {
          try {
            await navigator.share({
              title: shareTitle,
              text: data?.meta_description || '',
              url: shareUrl,
            });
          } catch (err) {
            console.log('Share cancelled or failed');
          }
        }
        break;
    }
  };

  // Calculate reading time
  const calculateReadingTime = (content) => {
    if (!content) return 0;
    const wordsPerMinute = 200;
    const textContent = content.replace(/<[^>]*>/g, '');
    const wordCount = textContent.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3ab549]"></div>
          <div className="text-lg text-gray-600 font-medium">Loading amazing content...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-red-50 to-pink-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">😞</div>
          <h2 className="text-2xl font-bold text-red-600 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error.message}</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#3ab549] text-white px-6 py-2 rounded-lg hover:bg-[#2d9639] transition-colors duration-200 font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-bold text-gray-700 mb-2">Blog post not found</h2>
          <p className="text-gray-500 mb-6">The article you're looking for doesn't exist or has been moved.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-[#3ab549] text-white px-6 py-2 rounded-lg hover:bg-[#2d9639] transition-colors duration-200 font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const readingTime = calculateReadingTime(data.body);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-4 sm:py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Navigation */}
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-[#3ab549] transition-colors duration-200 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-200" />
            <span className="font-medium">Back</span>
          </button>
        </div>

        <article className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          {/* Hero Image */}
          {data.image && (
            <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 overflow-hidden">
              <img
                src={`${baseURL}${data.image}`}
                alt={data.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          )}

          <div className="p-4 sm:p-6 lg:p-8">
            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              {data.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-gray-500 mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {new Date(data.created_at).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              {readingTime > 0 && (
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>{readingTime} min read</span>
                </div>
              )}
            </div>

            {/* Share Buttons */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-medium text-gray-700 mr-2">Share:</span>
                
                {/* Native Share (Mobile) */}
                {navigator.share && (
                  <button
                    onClick={() => handleShare('native')}
                    className="sm:hidden flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-full transition-colors duration-200"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="text-sm">Share</span>
                  </button>
                )}

                {/* Desktop Share Buttons */}
                <div className="hidden sm:flex items-center gap-2">
                  <button
                    onClick={() => handleShare('facebook')}
                    className="flex items-center justify-center w-9 h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors duration-200"
                    title="Share on Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('twitter')}
                    className="flex items-center justify-center w-9 h-9 bg-sky-500 hover:bg-sky-600 text-white rounded-full transition-colors duration-200"
                    title="Share on Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('linkedin')}
                    className="flex items-center justify-center w-9 h-9 bg-blue-700 hover:bg-blue-800 text-white rounded-full transition-colors duration-200"
                    title="Share on LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleShare('copy')}
                    className="flex items-center justify-center w-9 h-9 bg-gray-600 hover:bg-gray-700 text-white rounded-full transition-colors duration-200"
                    title="Copy link"
                  >
                    <Link className="w-4 h-4" />
                  </button>
                </div>

                {/* Mobile Share Buttons (Fallback) */}
                {!navigator.share && (
                  <div className="sm:hidden flex items-center gap-2">
                    <button
                      onClick={() => handleShare('facebook')}
                      className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full"
                    >
                      <Facebook className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleShare('twitter')}
                      className="flex items-center justify-center w-8 h-8 bg-sky-500 text-white rounded-full"
                    >
                      <Twitter className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleShare('copy')}
                      className="flex items-center justify-center w-8 h-8 bg-gray-600 text-white rounded-full"
                    >
                      <Link className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Content */}
            <div
              className="prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl max-w-none 
                         prose-headings:text-gray-900 prose-headings:font-bold
                         prose-p:text-gray-700 prose-p:leading-relaxed
                         prose-a:text-[#3ab549] prose-a:no-underline hover:prose-a:underline
                         prose-strong:text-gray-900 prose-strong:font-semibold
                         prose-ul:text-gray-700 prose-ol:text-gray-700
                         prose-li:text-gray-700 prose-li:leading-relaxed
                         prose-blockquote:border-l-[#3ab549] prose-blockquote:text-gray-600
                         prose-img:rounded-lg prose-img:shadow-md
                         prose-pre:bg-gray-50 prose-pre:border prose-pre:border-gray-200
                         prose-code:text-[#3ab549] prose-code:bg-gray-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded"
              dangerouslySetInnerHTML={{ __html: data.body }}
            />

            {/* Meta Description */}
            {data.meta_description && (
              <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-200">
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Summary</h3>
                  <p className="text-gray-600 italic leading-relaxed">{data.meta_description}</p>
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Bottom Navigation */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm hover:bg-white text-gray-700 px-6 py-3 rounded-full shadow-lg border border-white/20 transition-all duration-200 hover:shadow-xl hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">Back to Blog</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;