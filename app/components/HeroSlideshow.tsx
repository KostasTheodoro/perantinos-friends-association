'use client';

import { useState, useEffect } from 'react';

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Public placeholder images for preview
  const slides = [
    {
      title: 'Η Τέχνη της Γλυπτικής',
      subtitle: 'The Art of Sculpture',
      image: 'https://picsum.photos/1920/1080?random=1',
      color: 'from-purple-600 to-purple-900'
    },
    {
      title: 'Μάρμαρο και Τέχνη',
      subtitle: 'Marble and Art',
      image: 'https://picsum.photos/1920/1080?random=2',
      color: 'from-pink-500 to-red-600'
    },
    {
      title: 'Κλασική Ομορφιά',
      subtitle: 'Classical Beauty',
      image: 'https://picsum.photos/1920/1080?random=3',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      title: 'Το Εργαστήριο',
      subtitle: 'The Workshop',
      image: 'https://picsum.photos/1920/1080?random=4',
      color: 'from-green-400 to-teal-400'
    },
    {
      title: 'Τα Χέρια του Καλλιτέχνη',
      subtitle: "The Artist's Hands",
      image: 'https://picsum.photos/1920/1080?random=5',
      color: 'from-pink-400 to-yellow-300'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative w-full h-[70vh] md:h-[80vh] overflow-hidden bg-black">
      {/* Slideshow Backgrounds - Images with gradient fallback */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          {/* Background gradient as fallback */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.color}`} />
          {/* Background image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slide.image}
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-in-out"
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        </div>
      ))}

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-30" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4">
            Σωματείο Φίλων Μουσείου Γλυπτικής
          </h1>
          <p className="text-2xl md:text-4xl text-white mb-8">
            Ν. Περαντινός
          </p>
          <p className="text-xl md:text-2xl text-white mb-10 max-w-2xl mx-auto">
            Friends of N. Perantinos Sculpture Museum Association
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-sepia text-white px-10 py-4 rounded-lg border-2 border-sepia hover:bg-white hover:text-sepia transition-all font-bold text-lg shadow-2xl">
              Εξερευνήστε / Explore
            </button>
            <button className="bg-white text-sepia px-10 py-4 rounded-lg border-2 border-white hover:bg-sepia hover:text-white transition-all font-bold text-lg shadow-2xl">
              Επικοινωνία / Contact
            </button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-sepia w-8'
                : 'bg-white bg-opacity-50 hover:bg-opacity-75 w-3'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-700 bg-opacity-30 z-10">
        <div
          className="h-full bg-sepia transition-all duration-300 ease-linear"
          style={{
            width: `${((currentSlide + 1) / slides.length) * 100}%`,
          }}
        />
      </div>
    </div>
  );
};

export default HeroSlideshow;
