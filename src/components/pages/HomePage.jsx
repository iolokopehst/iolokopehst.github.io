import React from 'react';
import { ChevronRight } from 'lucide-react';
import StatisticsSection from '../sections/StatisticsSection';

const HomePage = ({ navigateToPage }) => (
  <div>
    {/* Hero Section */}
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
            IT Solutions & Support
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            Professional IT services for businesses and individuals. System administration, network solutions, and web development.
          </p>
          <button
            onClick={() => navigateToPage('services')}
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
          >
            Explore Services
            <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>

    {/* Statistics Section */}
    <StatisticsSection />

    {/* Featured Services Preview */}
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Our Services
        </h2>
        <p className="text-xl text-gray-300 mb-12">Comprehensive IT solutions tailored to your needs</p>
        <button
          onClick={() => navigateToPage('services')}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
        >
          View All Services
        </button>
      </div>
    </section>

    {/* Call to Action */}
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm p-12 rounded-2xl border border-purple-500/30 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
        <p className="text-gray-300 mb-8 text-lg">
          Let's discuss your IT needs and find the perfect solution for your business.
        </p>
        <button
          onClick={() => navigateToPage('contact')}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Contact Me Today
        </button>
      </div>
    </section>
  </div>
);

export default HomePage;
