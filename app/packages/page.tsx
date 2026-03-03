'use client';

import { useState } from 'react';
import { packages } from '../../data/packages';
import PackageCard from '../../components/packages/PackageCard';

export default function Packages() {
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedExperience, setSelectedExperience] = useState<string>('All');

  const countries = ['All', 'Rwanda', 'Uganda', 'Burundi'];
  const experiences = ['All', 'Wildlife', 'Cultural', 'Community-based', 'Nature / hiking'];

  const filteredPackages = packages.filter((pkg) => {
    const countryMatch = selectedCountry === 'All' || pkg.destination === selectedCountry;
    const experienceMatch = selectedExperience === 'All' || pkg.experienceType === selectedExperience;
    return countryMatch && experienceMatch;
  });

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold mb-4 text-gray-900">All Packages / Tours</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our diverse range of safari and tour packages across Rwanda, Uganda, Kenya, Tanzania, and Burundi.
            </p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                <div className="flex flex-col gap-2 w-full md:w-auto">
                    <label className="text-sm font-semibold text-gray-700">Destination</label>
                    <div className="flex flex-wrap gap-2">
                        {countries.map((country) => (
                            <button
                                key={country}
                                onClick={() => setSelectedCountry(country)}
                                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                                    selectedCountry === country
                                        ? 'bg-green-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {country}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="hidden md:block w-px h-12 bg-gray-200"></div>

                <div className="flex flex-col gap-2 w-full md:w-auto">
                    <label className="text-sm font-semibold text-gray-700">Experience Type</label>
                    <div className="flex flex-wrap gap-2">
                        {experiences.map((exp) => (
                            <button
                                key={exp}
                                onClick={() => setSelectedExperience(exp)}
                                className={`px-4 py-2 rounded-full text-sm transition-colors ${
                                    selectedExperience === exp
                                        ? 'bg-green-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {exp}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPackages.map((pkg) => (
                    <PackageCard key={pkg.id} pkg={pkg} />
                ))}
            </div>
        ) : (
            <div className="text-center py-12">
                <p className="text-xl text-gray-500">No packages found matching your criteria.</p>
                <button 
                    onClick={() => { setSelectedCountry('All'); setSelectedExperience('All'); }}
                    className="mt-4 text-green-600 hover:underline"
                >
                    Clear filters
                </button>
            </div>
        )}
      </div>
    </main>
  );
}
