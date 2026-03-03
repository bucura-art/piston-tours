import Link from 'next/link';
import { packages } from '../../data/packages';
import PackageCard from '../packages/PackageCard';

export default function FeaturedPackages() {
  // Select the first 4 packages to display
  const featuredPackages = packages.slice(0, 4);

  return (
    <section className="py-4 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Popular Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hand-picked experiences to give you the best of Rwanda, Uganda, Tanzania, Kenya and Burundi.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/packages" className="inline-block px-8 py-3 bg-black text-white font-bold rounded-md hover:bg-stone-800 transition-colors">
            View more packages
          </Link>
        </div>
      </div>
    </section>
  );
}
