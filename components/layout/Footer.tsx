import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#95b81e] text-stone-800">
      <div className="container grid md:grid-cols-4 gap-10 py-4 text-center md:text-left">
        {/* Brand */}
        <div>
          <Image
            src="/images/logo/piston_logo1.png"
            alt="Piston Tours & Safaris"
            width={200}
            height={200}
            className="mb-4 mx-auto md:mx-0 rounded-full border-2 border-black"
          />
        </div>

        {/* Explore */}
        <div>
          <h4 className="text-stone-900 font-bold mb-3">EXPLORE</h4>
          <ul className="space-y-2 text-sm font-bold text-blue-900">
            <li><Link href="/packages">TOUR PACKAGES</Link></li>
            <li><Link href="/services">OUR SERVICES</Link></li>
            <li><Link href="/destinations">DESTINATIONS</Link></li>
            <li><Link href="/gallery">GALLERY</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-stone-900 font-bold mb-3">COMPANY</h4>
          <ul className="space-y-2 text-sm font-bold text-blue-900">
            <li><Link href="/about">ABOUT US</Link></li>
            <li><Link href="/faq">FAQs</Link></li>
            <li><Link href="/terms">TERMS & CONDITIONS</Link></li>
            <li><Link href="/privacy">PRIVACY POLICY</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-stone-900 font-bold mb-3">CONNECT WITH US</h4>
          <ul className="flex gap-4 justify-center md:justify-start">
            <li>
              <Link href="https://wa.me/250792002381" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="bg-[#25D366] text-white w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.536 0 1.52 1.115 2.988 1.264 3.186.149.198 2.19 3.361 5.27 4.757.714.323 1.27.516 1.71.66.732.242 1.4.208 1.93.129.59-.086 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </Link>
            </li>
            <li> 
              <Link href="https://instagram.com/pistontourandsafaris" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="bg-[#E1306C] text-white w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </Link>
            </li>
            <li> 
              <Link href="https://tiktok.com/pistontourandsafaris" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="bg-[#000000] text-white w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.16c0 2.52-1.12 4.84-2.92 6.48-1.4 1.04-3.16 1.6-4.95 1.6-2.46 0-4.79-1.06-6.39-2.9-1.65-1.83-2.5-4.27-2.34-6.74.15-2.45 1.3-4.73 3.17-6.38 1.83-1.66 4.27-2.51 6.75-2.36.49.01.98.04 1.47.1V8.5c-1.64-.32-3.35.03-4.75.97-1.21.81-1.99 2.15-2.08 3.55-.1 1.45.5 2.89 1.57 3.85 1.06.96 2.48 1.41 3.9 1.21 1.43-.2 2.66-1.02 3.38-2.18.72-1.15 1.06-2.55 1.06-3.92V.02z" />
                </svg>
              </Link>
            </li>
            <li> 
              <Link href="https://facebook.com/pistontourandsafaris" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="bg-[#1877F2] text-white w-10 h-10 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.962.925-1.962 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </Link> 
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-900/10 py-6">
        <div className="container flex flex-col md:flex-row items-center justify-center relative">
          <div className="text-center text-sm font-medium text-stone-900">
            © {new Date().getFullYear()} PISTON TOURS & SAFARIS. All rights reserved.
          </div>
          <div className="mt-2 md:mt-0 md:absolute md:right-10">
            <Link
              href="https://Heisdieudonne.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block"
            >
              <Image
                src="/images/logo/developer-logo.jpg"
                alt="Developer"
                width={32}
                height={32}
                className="rounded-full border border-stone-900/10 transition-transform group-hover:scale-110"
              />
              <span className="absolute bottom-full right-0 mb-2 w-max px-2 py-1 text-xs font-bold text-white bg-black rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                Heisdieudonne
              </span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
