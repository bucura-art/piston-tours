'use client';

import { useState } from 'react';

export default function CollapsibleBestPractices() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="p-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full text-left group"
        type="button"
      >
        <h2 className="text-xl font-bold text-stone-900 mb-2 group-hover:text-green-600 transition-colors">
          Travel Best Practices
        </h2>
        <span className="text-2xl text-stone-500 font-light leading-none mb-2">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      
      {isOpen && (
        <div className="bg-stone-100 p-5 rounded-lg border border-stone-200">
          <ul className="space-y-3 text-stone-700">
            <li className="flex gap-3 items-start">
              <span className="text-green-600 font-bold mt-0.5">✓</span>
              <span>Pack casual comfortable hiking boots and breathable clothing.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-green-600 font-bold mt-0.5">✓</span>
              <span>Bring sunscreen, and a hat.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-green-600 font-bold mt-0.5">✓</span>
              <span>Respect wildlife rules and maintain safe distances.</span>
            </li>
            <li className="flex gap-3 items-start">
              <span className="text-green-600 font-bold mt-0.5">✓</span>
              <span>Plastic bags are banned in Rwanda; use reusable bags.</span>
            </li>
          </ul>
        </div>
      )}
    </section>
  );
}