import Link from 'next/link';
import Image from 'next/image';
import { Package } from '../../data/packages';

interface PackageCardProps {
  pkg: Package;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  return (
    <div className="group flex flex-col h-full bg-[#163861] border border-[#295fa0] rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-56 w-full bg-gray-200">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="flex flex-col flex-grow px-5 py-2">
        <div className="flex justify-between items-start mb-3">
          <span className="inline-block px-2 py-1 text-xs font-semibold text-white bg-green-600 rounded-full">
            {pkg.destination}
          </span>
          <span className="text-sm text-stone-300 flex items-center">
             DURATION: {pkg.duration}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#eeb001] transition-colors">
          {pkg.title}
        </h3>
        
        <p className="text-white text-medium mb-4 line-clamp-3 flex-grow">
          {pkg.description}
        </p>

        <div className="pt-4 mt-auto border-t border-white/10 flex items-center justify-between">
          <span className="text-xs font-medium text-stone-300 uppercase tracking-wide">
            {pkg.experienceType}
          </span>
          <Link 
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#eeb001] rounded-md hover:bg-black transition-colors"
          >
            More Details
          </Link>
        </div>
      </div>
    </div>
  );
}