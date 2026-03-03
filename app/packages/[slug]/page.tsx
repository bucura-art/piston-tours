import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { packages } from '../../../data/packages';
import CollapsibleBestPractices from '../../../components/packages/CollapsibleBestPractices';
import PackageCard from '../../../components/packages/PackageCard';

// Generate static params for all packages to enable static export/optimization
export async function generateStaticParams() {
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export default async function PackageDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  // Get related packages (exclude current one, take up to 4)
  const relatedPackages = packages.filter((p) => p.slug !== slug).slice(0, 4);

  return (
    <main className="min-h-screen bg-stone-50 pt-8 pb-12">
      <div className="container mx-auto px-4 py-0 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Content */}
        <div className="lg:col-span-2 space-y-12">
          
          {/* Description */}
          <section className="p-6 bg-[#295fa0] rounded-xl">
            <Link href="/packages" className="inline-flex items-center text-stone-300 hover:text-white mb-6 transition-colors group">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Back to Packages
            </Link>

            <div className="flex flex-wrap gap-2 mb-1">
              <span className="px-3 py-1 bg-green-600 text-white text-sm font-bold rounded-full uppercase tracking-wide">
                {pkg.destination}
              </span>
              <span className="px-3 py-1 bg-white/10 text-stone-200 text-sm font-bold rounded-full">
                {pkg.experienceType}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-1 leading-tight">
              {pkg.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-stone-300 text-base font-medium mb-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">DURATION:</span> {pkg.duration}
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">PRICE:</span> {pkg.price}/person
              </div>
            </div>

            <h2 className="text-xl font-bold text-white mb-1">Overview</h2>
            <p className="text-base text-stone-300 leading-relaxed m-0">
              {pkg.description}
            </p>
          </section>

          {/* Section 2: Highlights */}
          <section className="p-0">
            <h2 className="text-xl font-bold text-stone-900 mb-2">Trip Highlights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pkg.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-stone-200 shadow-sm">
                  <div className="mt-1 text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                      <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-medium text-stone-800">{highlight}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Daily Itinerary */}
          <section className="p-0">
            <h2 className="text-xl font-bold text-stone-900 mb-2">Daily Itinerary</h2>
            <div className="relative border-l-2 border-stone-200 ml-3 md:ml-4 space-y-8 pb-0">
              {pkg.itinerary.map((day) => (
                <div key={day.day} className="relative pl-8 md:pl-12">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[9px] top-0 h-5 w-5 rounded-full bg-green-600 border-4 border-stone-50"></div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-2">
                    <span className="inline-block px-2 py-1 bg-stone-200 text-stone-700 text-xs font-bold uppercase rounded">
                      Day {day.day}
                    </span>
                    <h3 className="text-xl font-bold text-stone-900">
                      {day.title}
                    </h3>
                  </div>
                  
                  <p className="text-stone-600 leading-relaxed m-0">
                    {day.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 4: Exclusions */}
          <section className="p-0">
            <h2 className="text-xl font-bold text-stone-900 mb-2">Package Exclusions</h2>
            <ul className="space-y-2 text-stone-600">
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>International flights and airport taxes</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>Visa fees (where applicable)</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>Personal travel insurance</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>Tips and gratuities for guides and staff</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>Alcoholic beverages and personal expenses</span>
              </li>
              <li className="flex gap-3 items-start">
                <span className="text-red-600 font-bold mt-0.5">✕</span>
                <span>Laundry services (unless specified)</span>
              </li>
            </ul>
          </section>

          {/* Section 5: Best Practices */}
          <CollapsibleBestPractices />
        </div>

        {/* Right Column: Sticky CTA (Desktop) / Bottom Section (Mobile) */}
        <div className="hidden lg:block lg:col-span-1">
          <div className="sticky top-24 bg-white rounded-xl border border-stone-200 shadow-lg overflow-hidden">
            <div className="relative h-56 w-full bg-stone-200">
              <Image
                src={pkg.image}
                alt={pkg.title}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            <div className="p-6">
              <h3 className="text-xl font-bold text-stone-900 mb-2">Book This Trip</h3>
              <p className="text-stone-500 text-sm mb-6">
                Interested in the <span className="font-semibold text-stone-800">{pkg.title}</span>? 
                Contact us to check availability and customize your experience.
              </p>
              
              <div className="space-y-4">
                <Link 
                  href={`https://wa.me/250792002381?text=${encodeURIComponent(`Hello, I want to book this package: ${pkg.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-3 bg-[#25D366] text-white text-sm font-medium rounded-md hover:bg-[#128C7E] transition-colors gap-2 w-full"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
                  Book Now
                </Link>
                <div className="text-center">
                  <span className="text-xs text-stone-500">Clicking will open WhatsApp with pre-filled message</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Related Packages Section */}
      <div className="container mx-auto px-4 mt-16">
        <h2 className="text-2xl font-bold text-stone-900 mb-6">Related Packages</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedPackages.map((relatedPkg) => (
            <PackageCard key={relatedPkg.id} pkg={relatedPkg} />
          ))}
        </div>
      </div>

      {/* Mobile Floating Action Button (FAB) */}
      <Link
        href={`https://wa.me/250792002381?text=${encodeURIComponent(`Hello, I want to book this package: ${pkg.title}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 lg:hidden flex items-center justify-center px-6 py-3 bg-[#25D366] text-white rounded-full shadow-xl hover:bg-[#128C7E] transition-transform hover:scale-105 gap-2 font-bold"
        aria-label="Book Now"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg>
        <span>Book Now</span>
      </Link>
    </main>
  );
}
