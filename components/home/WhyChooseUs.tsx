'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { testimonials } from '../../data/testimonials';

export default function WhyChooseUs() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animationId: number;
    
    const scroll = () => {
      // Reset to start if we've scrolled past the first set of items (half width due to duplication)
      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      } else {
        el.scrollLeft += 1; // Adjust scroll speed here
      }
      animationId = requestAnimationFrame(scroll);
    };

    const start = () => {
      cancelAnimationFrame(animationId);
      animationId = requestAnimationFrame(scroll);
    };

    const stop = () => {
      cancelAnimationFrame(animationId);
    };

    start();
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', start);
    el.addEventListener('touchstart', stop);
    el.addEventListener('touchend', start);

    return () => {
      stop();
      el.removeEventListener('mouseenter', stop);
      el.removeEventListener('mouseleave', start);
      el.removeEventListener('touchstart', stop);
      el.removeEventListener('touchend', start);
    };
  }, []);

    const features = [
    {
      title: 'Local Expertise',
      description: 'Our guides are locals with deep knowledge of the wildlife, culture, and hidden gems of the region.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-[#eeb001]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
    },
    {
      title: 'Trusted & Safe',
      description: 'Your safety is our priority. We use well-maintained 4x4 vehicles and follow strict safety protocols.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-[#eeb001]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      ),
    },
    {
      title: 'Customized Experiences',
      description: 'We customize every trip to fit your interests, whether it\'s gorilla trekking, cultural tours, or hiking.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-[#eeb001]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-2 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Why Choose Us Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4 text-stone-900">Why choose Piston Tours and Safaris</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            We are dedicated to providing authentic, safe, and unforgettable travel experiences in the heart of Africa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <div key={index} className="bg-[#0f766e] p-8 rounded-xl shadow-sm border border-[#0f766e] text-center hover:shadow-md transition-shadow text-white">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-white/10 rounded-full">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/90 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Reviews Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-4 text-stone-900 text-center">Hear it from our Travelers</h2>
          <p className="text-stone-600 text-center max-w-2xl mx-auto">
            Read reviews from travelers who have explored East Africa with us.
          </p>
        </div>
      </div>

      {/* Horizontal Sliding Cards - Full Width */}
      <div 
        ref={scrollRef}
        className="flex overflow-x-auto pb-8 gap-6 scrollbar-hide w-full px-4"
      >
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <div 
                key={`${testimonial.id}-${index}`} 
                className="w-[300px] md:w-[350px] bg-[#163861] p-6 rounded-xl shadow-sm border border-[#163861] flex-shrink-0 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-14 h-14 flex-shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.surname}
                      fill
                      className="object-cover rounded-full border-2 border-green-100"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{testimonial.surname}</h4>
                    <span className="text-xs text-stone-300 uppercase tracking-wide">{testimonial.location}</span>
                  </div>
                </div>
                
                <div className="flex-grow">
                  <div className="flex text-yellow-400 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-stone-200 italic text-sm leading-relaxed">
                    {testimonial.review}
                  </p>
                </div>
              </div>
            ))}
      </div>

      <div className="text-center mt-6 text-stone-600">
        <p>
          Visit our <a href="#" className="text-green-600 hover:underline font-medium">TripAdvisor</a> or <a href="#" className="text-green-600 hover:underline font-medium">Google </a> Profiles for more reviews.
        </p>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
