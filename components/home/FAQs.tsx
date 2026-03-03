"use client";

import Link from 'next/link';
import { useState } from 'react';
import { faqs } from '../../data/faqs';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const displayedFaqs = faqs.slice(0, 4);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 text-stone-900">Frequently Asked Questions</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">Answers to common questions about travel, bookings, and our services.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedFaqs.map((item, idx) => (
            <div key={idx} className="bg-stone-50 rounded-lg border border-stone-100 overflow-hidden">
              <button
                onClick={() => toggleFAQ(idx)}
                className="w-full flex justify-between items-center p-6 text-left bg-stone-100 hover:bg-stone-200 transition-colors"
                aria-expanded={openIndex === idx}
              >
                <span className="font-bold text-stone-900 pr-4">{item.question}</span>
                <span className="text-stone-500 flex-shrink-0">
                  {openIndex === idx ? (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                    </svg>
                  )}
                </span>
              </button>
              {openIndex === idx && (
                <div className="p-6 pt-0 text-stone-600 leading-relaxed border-t border-stone-200/50">
                  <div className="mt-3 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-green-600 bg-green-50 px-2 py-1 rounded">
                      {item.category}
                    </span>
                  </div>
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/faq" className="inline-block px-8 py-3 bg-black text-white font-bold rounded-md hover:bg-stone-800 transition-colors">
            View All FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
