"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Close mobile menu on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-[#95b81e] backdrop-blur border-b border-white/20">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-stone-900">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
          <span>PISTON</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-white">
          <Link href="/about" className="bg-black border border-stone-800 px-4 py-2 rounded-md hover:bg-stone-800 transition-colors">ABOUT US</Link>
          <Link href="/packages" className="bg-black border border-stone-800 px-4 py-2 rounded-md hover:bg-stone-800 transition-colors">TOUR PACKAGES</Link>
          <Link href="/destinations" className="bg-black border border-stone-800 px-4 py-2 rounded-md hover:bg-stone-800 transition-colors">DESTINATIONS</Link>
          <Link href="/gallery" className="bg-black border border-stone-800 px-4 py-2 rounded-md hover:bg-stone-800 transition-colors">GALLERY</Link>
          <Link
            href="/contact"
            className="bg-[#eeb001] text-white px-4 py-2 rounded-md hover:bg-black transition-colors"
          >
            CONTACT US
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white text-3xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-[#95b81e] border-t border-white/20 text-white">
          <nav className="flex flex-col gap-4 p-6 text-sm font-bold" onClick={() => setOpen(false)}>
            <Link href="/about" className="bg-black border border-white px-4 py-4 rounded-md hover:bg-stone-800 transition-colors">ABOUT US</Link>
            <Link href="/packages" className="bg-black border border-white px-4 py-4 rounded-md hover:bg-stone-800 transition-colors">OUR PACKAGES</Link>
            <Link href="/destinations" className="bg-black border border-white px-4 py-4 rounded-md hover:bg-stone-800 transition-colors">DESTINATIONS</Link>
            <Link href="/gallery" className="bg-black border border-white px-4 py-4 rounded-md hover:bg-stone-800 transition-colors">GALLERY</Link>
            <Link
              href="/contact"
              className="mt-2 bg-[#eeb001] text-white text-center py-4 px-4 rounded-md hover:bg-stone-900 w-fit"
            >
              CONTACT US
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
