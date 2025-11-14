'use client';

import { useState } from 'react';
import Link from 'next/link';

const Navigation = () => {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [language, setLanguage] = useState<'el' | 'en'>('el');

  const translations = {
    el: {
      home: 'Αρχική',
      programs: 'Τα Προγράμματα Μας',
      gallery: 'Φωτογραφίες',
      about: 'Σχετικά',
      sculptor: 'Ο Γλύπτης Ν. Περαντινός',
      museum: 'Το Μουσείο',
      history: 'Ιστορικό Αρχείο',
      contact: 'Επικοινωνία',
    },
    en: {
      home: 'Home',
      programs: 'Our Programs',
      gallery: 'Gallery',
      about: 'About',
      sculptor: 'Sculptor N. Perantinos',
      museum: 'The Museum',
      history: 'Historical Record',
      contact: 'Contact Us',
    },
  };

  const t = translations[language];

  return (
    <nav className="bg-white border-b-2 border-gray-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-center items-center h-20">
          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-10">
            <Link href="/" className="text-base font-semibold text-black hover:text-sepia transition-all border-b-2 border-transparent hover:border-sepia pb-1">
              {t.home}
            </Link>

            <Link href="/programs" className="text-base font-semibold text-black hover:text-sepia transition-all border-b-2 border-transparent hover:border-sepia pb-1">
              {t.programs}
            </Link>

            <Link href="/gallery" className="text-base font-semibold text-black hover:text-sepia transition-all border-b-2 border-transparent hover:border-sepia pb-1">
              {t.gallery}
            </Link>

            {/* About Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setIsAboutOpen(true)}
              onMouseLeave={() => setIsAboutOpen(false)}
            >
              <button className="text-base font-semibold text-black hover:text-sepia transition-all flex items-center gap-1.5 border-b-2 border-transparent hover:border-sepia pb-1">
                {t.about}
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${isAboutOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isAboutOpen && (
                <div className="absolute top-full left-0 pt-2 z-50">
                  <div className="w-72 bg-white border-2 border-gray-300 shadow-xl rounded-lg overflow-hidden">
                    <Link
                      href="/about/sculptor"
                      className="block px-6 py-4 text-base font-bold text-black hover:text-sepia transition-all"
                    >
                      {t.sculptor}
                    </Link>
                    <Link
                      href="/about/museum"
                      className="block px-6 py-4 text-base font-bold text-black hover:text-sepia transition-all"
                    >
                      {t.museum}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/history" className="text-base font-semibold text-black hover:text-sepia transition-all border-b-2 border-transparent hover:border-sepia pb-1">
              {t.history}
            </Link>

            <Link href="/contact" className="text-base font-semibold text-black hover:text-sepia transition-all border-b-2 border-transparent hover:border-sepia pb-1">
              {t.contact}
            </Link>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'el' ? 'en' : 'el')}
              className="px-4 py-2 border-2 border-gray-400 rounded-md hover:bg-sepia hover:text-white hover:border-sepia transition-all text-sm font-bold tracking-wider"
            >
              {language === 'el' ? 'EN' : 'ΕΛ'}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-black">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
