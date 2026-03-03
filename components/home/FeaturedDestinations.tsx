import Link from 'next/link';
import { destinations } from '../../data/destinations';
import DestinationCard from '../destinations/DestinationCard';

export default function FeaturedDestinations() {
  const featured = destinations.slice(0, 4);

  return (
    <section className="py-2 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-900 mb-4">Top destinations</h2>
            <p className="text-stone-600 max-w-2xl mx-auto">
              Hand-picked top destinations to inspire your next trip.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {featured.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/destinations" className="inline-block px-8 py-3 bg-black text-white font-bold rounded-md hover:bg-stone-800 transition-colors">
            View more destinations
          </Link>
        </div>
      </div>
    </section>
  );
}