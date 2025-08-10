/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import useAxios from '../../hooks/useAxios';

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);
    const { data, loading, error } = useAxios('home');

    // Get base URL for images
    const baseURL = import.meta.env.VITE_BASE_URL || 'https://ipipasa.com/';

    // Create slides array from API data or fallback to empty array
    const slides = data?.sliders ? data.sliders.map(slider => ({
        id: slider.id,
        title: slider.slider_title,
        image: `${baseURL}${slider.image}`,
        url: slider.url,
        slug: slider.slug
    })) : [];

    // Auto-slide functionality
    useEffect(() => {
        if (!isPlaying || slides.length === 0) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 5000);

        return () => clearInterval(interval);
    }, [currentSlide, isPlaying, slides.length]);

    // Loading state
    if (loading) {
        return (
            <div className="relative w-full mx-auto bg-white overflow-hidden shadow-2xl">
                <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-200 animate-pulse">
                    <div className="flex items-center justify-center h-full">
                        <div className="text-gray-500 text-lg">Loading slides...</div>
                    </div>
                </div>
            </div>
        );
    }

    // Error state - FIXED: Extract message from error object
    if (error) {
        const errorMessage = error?.message || error?.toString() || 'An error occurred while loading slides';
        return (
            <div className="relative w-full mx-auto bg-white overflow-hidden shadow-2xl">
                <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-red-50">
                    <div className="flex items-center justify-center h-full">
                        <div className="text-red-500 text-lg">Error loading slides: {errorMessage}</div>
                    </div>
                </div>
            </div>
        );
    }

    // No slides available
    if (!slides || slides.length === 0) {
        return (
            <div className="relative w-full mx-auto bg-white overflow-hidden shadow-2xl">
                <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden bg-gray-100">
                    <div className="flex items-center justify-center h-full">
                        <div className="text-gray-500 text-lg">No slides available</div>
                    </div>
                </div>
            </div>
        );
    }

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="relative w-full mx-auto bg-white overflow-hidden shadow-2xl">
            {/* Image Container */}
            <div className="relative w-full h-96 md:h-[500px] lg:h-[600px] overflow-hidden">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                        }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title || `Slide ${index + 1}`}
                            className="w-full h-full object-contain bg-white"
                            loading="lazy"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Found';
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                        
                        {/* Optional: Show slide title */}
                        {slide.title && (
                            <div className="absolute bottom-20 left-6 z-10">
                                <h3 className="text-white text-xl md:text-2xl font-bold bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
                                    {slide.title}
                                </h3>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Animated Overlay Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(8)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-white/20 rounded-full animate-pulse"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 4}s`,
                            animationDuration: `${2 + Math.random() * 3}s`
                        }}
                    />
                ))}
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20">
                <div className="flex items-center space-x-6 bg-white/50 backdrop-blur-xl rounded-full px-6 py-3 border border-white/20">
                    {/* Play/Pause Button */}
                    <button
                        onClick={togglePlayPause}
                        className="p-2 rounded-full bg-[#3ab549]/20 hover:bg-[#3ab549]/30 transition-all duration-200 group border border-[#3ab549]/30"
                    >
                        {isPlaying ? (
                            <Pause className="w-4 h-4 text-[#3ab549] group-hover:scale-110 transition-transform" />
                        ) : (
                            <Play className="w-4 h-4 text-[#3ab549] group-hover:scale-110 transition-transform" />
                        )}
                    </button>

                    {/* Slide Indicators */}
                    <div className="flex space-x-3">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`relative w-3 h-3 rounded-full transition-all duration-300 ${
                                    index === currentSlide
                                        ? 'bg-[#3ab549] scale-125'
                                        : 'bg-white/50 hover:bg-[#3ab549]/70 hover:scale-110'
                                }`}
                            >
                                {index === currentSlide && (
                                    <div className="absolute inset-0 rounded-full bg-[#3ab549] animate-ping" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Progress Ring */}
                    <div className="relative w-8 h-8">
                        <svg className="w-8 h-8 transform -rotate-90" viewBox="0 0 32 32">
                            <circle
                                cx="16"
                                cy="16"
                                r="12"
                                fill="none"
                                stroke="rgba(255,255,255,0.3)"
                                strokeWidth="2"
                            />
                            <circle
                                cx="16"
                                cy="16"
                                r="12"
                                fill="none"
                                stroke="#3ab549"
                                strokeWidth="2"
                                strokeDasharray="75.4"
                                strokeDashoffset={75.4 - (75.4 * ((currentSlide + 1) / slides.length))}
                                className="transition-all duration-300 ease-out"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Arrow Navigation */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-white/50 backdrop-blur-sm border border-[#3ab549]/30 hover:bg-[#3ab549]/20 hover:border-[#3ab549]/60 transition-all duration-200 group"
            >
                <ChevronLeft className="w-5 h-5 text-[#3ab549] group-hover:scale-110 group-hover:-translate-x-1 transition-all" />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 p-3 rounded-full bg-white/50 backdrop-blur-sm border border-[#3ab549]/30 hover:bg-[#3ab549]/20 hover:border-[#3ab549]/60 transition-all duration-200 group"
            >
                <ChevronRight className="w-5 h-5 text-[#3ab549] group-hover:scale-110 group-hover:translate-x-1 transition-all" />
            </button>

            {/* Slide Counter */}
            <div className="absolute top-4 right-4 z-20 bg-white/50 backdrop-blur-sm rounded-full px-3 py-1.5 border border-[#3ab549]/30">
                <span className="text-[#3ab549] font-medium text-sm">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
            </div>

            {/* Thumbnail Navigation */}
            <div className="absolute bottom-16 left-4 z-20 space-y-2">
                {slides.map((slide, index) => (
                    <button
                        key={slide.id}
                        onClick={() => goToSlide(index)}
                        className={`block w-12 h-8 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                            index === currentSlide
                                ? 'border-[#3ab549] scale-110 shadow-lg shadow-[#3ab549]/30'
                                : 'border-white/30 hover:border-[#3ab549]/60 hover:scale-105'
                        }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title || `Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/100x60?text=No+Image';
                            }}
                        />
                    </button>
                ))}
            </div>

            {/* Slide Transition Effect */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[#3ab549]/5 opacity-0 hover:opacity-100 transition-all duration-1000" />
            </div>
        </div>
    );
};

export default Hero;