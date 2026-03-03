'use client';

import { useState } from 'react';
import { faqs } from '../../data/faqs';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            Everything you need to know about planning your safari adventure with Piston Tours.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-lg border border-stone-200 overflow-hidden shadow-sm transition-all duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-6 text-left focus:outline-none bg-stone-100 hover:bg-stone-200 transition-colors"
              >
                <span className="font-bold text-stone-900 text-lg pr-8">{faq.question}</span>
                <span className="text-stone-900">
                  {openIndex === index ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  )}
                </span>
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-stone-600 leading-relaxed border-t border-stone-100 mt-2">
                  <div className="mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-1 rounded">
                      {faq.category}
                    </span>
                  </div>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-green-50 p-8 rounded-xl border border-green-100">
          <h3 className="text-xl font-bold text-stone-900 mb-2">Still have questions?</h3>
          <p className="text-stone-600 mb-6">
            Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.
          </p>
          <a 
            href="/contact" 
            className="inline-block bg-[#eeb001] text-white font-bold py-3 px-8 rounded-md hover:bg-stone-900 transition-colors"
          >
            CONTACT US
          </a>
        </div>
      </div>
    </main>
  );
}
