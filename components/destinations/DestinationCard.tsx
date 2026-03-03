import Image from 'next/image';
import { Destination } from '../../data/destinations';

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <div className="bg-[#163861] rounded-lg shadow-md overflow-hidden border border-gray-200 flex flex-col h-full hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-[#0f2b45]">
        <Image
          src={destination.image}
          alt={destination.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="px-6 py-2 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">{destination.name}</h3>
          <span className="bg-[#2a881d] text-white text-xs font-semibold px-2.5 py-0.5 rounded">
            {destination.country}
          </span>
        </div>
        
        <p className="text-white text-medium mb-4 flex-grow">
          {destination.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {destination.highlights.map((highlight, index) => (
            <span key={index} className="text-xs bg-white/10 text-gray-200 px-2 py-1 rounded-md">
              {highlight}
            </span>
          ))}
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-auto">
          <a 
            href={`https://wa.me/250792002381?text=${encodeURIComponent(`Hello I am interested in visiting ${destination.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 transition-colors gap-2 w-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
            </svg>
            Book A Visit
          </a>
        </div>
      </div>
    </div>
  );
}
