'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-black mb-4">
            Επικοινωνία
          </h1>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">
            Contact Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Επικοινωνήστε μαζί μας για οποιαδήποτε ερώτηση ή πληροφορία
          </p>
          <p className="text-base text-gray-500">
            Get in touch with us for any questions or information
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-300">
            <h3 className="text-2xl font-bold text-black mb-6">
              Στείλτε μας μήνυμα / Send us a message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Όνομα / Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sepia focus:outline-none transition-colors"
                  placeholder="Το όνομά σας / Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sepia focus:outline-none transition-colors"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Θέμα / Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sepia focus:outline-none transition-colors"
                  placeholder="Θέμα μηνύματος / Message subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Μήνυμα / Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-sepia focus:outline-none transition-colors resize-none"
                  placeholder="Το μήνυμά σας / Your message"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-sepia text-white px-8 py-4 rounded-lg border-2 border-sepia hover:bg-white hover:text-sepia transition-all font-bold text-lg shadow-md"
              >
                Αποστολή / Submit
              </button>
            </form>
          </div>

          {/* Map and Contact Info */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-300 h-[400px] flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📍</div>
                <p className="text-lg font-bold text-gray-700">Τοποθεσία Χάρτη</p>
                <p className="text-base text-gray-500">Map Location Placeholder</p>
                <p className="text-sm text-gray-400 mt-2">Google Maps will be integrated here</p>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-gray-300">
              <h3 className="text-2xl font-bold text-black mb-6">
                Στοιχεία Επικοινωνίας / Contact Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg className="w-6 h-6 text-sepia mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-700">Διεύθυνση / Address:</p>
                    <p className="text-gray-600">[Address will be added]</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-sepia mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-700">Τηλέφωνο / Phone:</p>
                    <p className="text-gray-600">[Phone will be added]</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <svg className="w-6 h-6 text-sepia mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-gray-700">Email:</p>
                    <p className="text-gray-600">[Email will be added]</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
