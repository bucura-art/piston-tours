import Link from "next/link";
import Image from "next/image";
import { partners } from "@/data/partners";

export default function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-[#153157]" />

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <div className="mx-auto mb-4 w-fit rounded-full border-[3px] border-black p-1">
          <Image
            src="/images/logo/piston_logo1.png"
            alt="Piston Tours Logo"
            width={100}
            height={100}
            className="rounded-full border-[3px] border-black"
          />
        </div>
        
        <p className="text-lg md:text-2xl mb-10 max-w-2xl mx-auto text-stone-100 drop-shadow-md">
          Unforgettable safaris in East Africa: <span className="bg-yellow-700 px-1 skew">RWANDA</span>, UGANDA, TANZANIA, KENYA and BURUNDI. 
          Discover majestic wildlife and vibrant cultures with Piston Tours and Safaris.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/packages" className="bg-black border border-stone-800 text-white text-lg px-8 py-3 rounded-md hover:bg-stone-800 transition-colors font-bold min-w-[180px] flex items-center justify-center">
            EXPLORE PACKAGES
          </Link>
          <Link href="/contact" className="bg-[#eeb001] text-white text-lg px-8 py-3 rounded-md hover:bg-black transition-colors font-bold min-w-[180px] flex items-center justify-center">
            PLAN A TRIP
          </Link>
        </div>

        {/* Partners */}
        <div className="mt-12 w-full max-w-4xl mx-auto">
          <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-6">Trusted by:</h3>
          <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_20%,white_80%,transparent)]">
            <div className="flex gap-8 w-max flex-nowrap marquee-scroll">
              {[...partners, ...partners].map((partner, index) => (
                <div
                  key={`${partner.id}-${index}`}
                  className="relative w-24 h-12 rounded-md bg-white border border-white/30 overflow-hidden flex items-center justify-center hover:scale-110 transition-transform shrink-0"
                >
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    width={96}
                    height={48}
                    className="object-contain w-full h-full p-2"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/250792002381"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-all z-50 flex items-center justify-center hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
        </svg>
      </a>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-scroll {
          animation: marquee 20s linear infinite;
        }
        .marquee-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
