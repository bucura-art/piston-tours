'use client';

import { useState, useMemo } from 'react';
import { destinations, countries } from '../../data/destinations';
import DestinationCard from '../../components/destinations/DestinationCard';

export default function Destinations() {
  const [selectedCountry, setSelectedCountry] = useState<string>('All');

  const filteredDestinations = useMemo(() => {
    if (selectedCountry === 'All') {
      return destinations;
    }
    return destinations.filter(dest => dest.country === selectedCountry);
  }, [selectedCountry]);

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Top Destinations</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Explore the most breathtaking destinations across East Africa. From mountain gorillas to pristine beaches, discover your next adventure.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Country Filter */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter by Country</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedCountry('All')}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                selectedCountry === 'All'
                  ? 'bg-[#388b1e] text-white'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              All Destinations
            </button>
            {countries.map(country => (
              <button
                key={country}
                onClick={() => setSelectedCountry(country)}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                  selectedCountry === country
                    ? 'bg-[#388b1e] text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {country}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div>
          <p className="text-sm text-gray-600 mb-6">
            Showing {filteredDestinations.length} destination{filteredDestinations.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map(destination => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No destinations found for the selected filter.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
