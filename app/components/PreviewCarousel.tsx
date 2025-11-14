'use client';

import { useState, useEffect } from 'react';

const PreviewCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Gallery categories with favorite preview images
  const images = [
    {
      src: 'https://picsum.photos/800/600?random=10',
      title: 'Γλυπτά',
      titleEn: 'Sculptures',
      description: 'Explore our sculpture collection',
      category: 'sculptures'
    },
    {
      src: 'https://picsum.photos/800/600?random=11',
      title: 'Κλασική Τέχνη',
      titleEn: 'Classical Art',
      description: 'Classical pieces by N. Perantinos',
      category: 'classical-art'
    },
    {
      src: 'https://picsum.photos/800/600?random=12',
      title: 'Το Εργαστήριο',
      titleEn: 'The Workshop',
      description: 'Behind the scenes of creation',
      category: 'workshop'
    },
    {
      src: 'https://picsum.photos/800/600?random=13',
      title: 'Πορτραίτα',
      titleEn: 'Portraits',
      description: 'Portrait sculptures and busts',
      category: 'portraits'
    },
    {
      src: 'https://picsum.photos/800/600?random=14',
      title: 'Σύγχρονα Έργα',
      titleEn: 'Contemporary Works',
      description: 'Modern interpretations and recent works',
      category: 'contemporary'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, 4000);

      return () => clearInterval(timer);
    }
  }, [isPaused, images.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-4xl font-extrabold text-black mb-4 text-center">
        Αγαπημένα / Favorites
      </h2>
      <p className="text-center text-gray-600 mb-8 text-lg">
        Ανακαλύψτε τις κατηγορίες της συλλογής μας / Discover our collection categories
      </p>

      <div
        className="relative group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Main Carousel Container */}
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-2xl shadow-2xl bg-gray-900">
          {/* Images */}
          {images.map((image, index) => {
            let position = 'translate-x-full opacity-0';
            if (index === currentIndex) {
              position = 'translate-x-0 opacity-100';
            } else if (index < currentIndex || (currentIndex === 0 && index === images.length - 1)) {
              position = '-translate-x-full opacity-0';
            }

            return (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-700 ease-in-out ${position}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full object-cover"
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Text Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white z-10">
            <h3 className="text-3xl md:text-4xl font-bold mb-2 animate-fadeIn">
              {images[currentIndex].title}
            </h3>
            <p className="text-lg md:text-xl opacity-90 mb-1 animate-fadeIn" style={{ animationDelay: '100ms' }}>
              {images[currentIndex].titleEn}
            </p>
            <p className="text-base md:text-lg opacity-80 mb-6 animate-fadeIn" style={{ animationDelay: '200ms' }}>
              {images[currentIndex].description}
            </p>

            {/* View Gallery Button */}
            <button
              onClick={() => window.location.href = `/gallery/${images[currentIndex].category}`}
              className="inline-flex items-center gap-2 bg-sepia hover:bg-sepia/90 text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 hover:scale-105 shadow-lg animate-fadeIn"
              style={{ animationDelay: '300ms' }}
            >
              Δείτε τη Συλλογή / View Gallery
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>

          {/* Left Arrow */}
          <button
            onClick={goToPrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
            aria-label="Previous slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={goToNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 z-10"
            aria-label="Next slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={3}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          {/* Pause Indicator */}
          {isPaused && (
            <div className="absolute top-4 right-4 bg-sepia/80 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Paused
            </div>
          )}
        </div>

        {/* Thumbnail Navigation Dots */}
        <div className="flex justify-center items-center gap-3 mt-6">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? 'bg-sepia w-12 h-3'
                  : 'bg-gray-400 hover:bg-gray-600 w-3 h-3'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="text-center mt-4 text-gray-600 font-semibold">
          {currentIndex + 1} / {images.length}
        </div>
      </div>
    </div>
  );
};

export default PreviewCarousel;
