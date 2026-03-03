import Image from 'next/image';
import { galleryImages } from '../../data/gallery';

export default function Gallery() {
  return (
    <main className="min-h-screen bg-stone-50">
      <div className="bg-stone-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Our gallery</h1>
          <p className="text-xl text-stone-300 max-w-2xl mx-auto">
            A glimpse into the breathtaking landscapes, wildlife, and culture that await you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        {/* Masonry Layout */}
        <div className="columns-1 md:columns-2 lg:columns-4 gap-4 space-y-4">
          {galleryImages.map((image) => (
            <div key={image.id} className="break-inside-avoid mb-4 group relative overflow-hidden rounded-lg">
              {/* 
                Note: For a true masonry layout with unknown aspect ratios, 
                we use standard img tag or Next.js Image with 'width/height' or 'responsive' 
                but NOT 'fill' unless the container has a fixed aspect ratio.
                Here we assume images might have different sizes.
              */}
                  <div className="relative w-full">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      sizes="(min-width:1024px) 25vw, (min-width:768px) 50vw, 100vw"
                      className="w-full h-48 md:h-56 lg:h-48 rounded-lg transform transition-transform duration-500 group-hover:scale-105 object-cover"
                      quality={75}
                    />
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-lg"></div>
                 <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-lg">
                    <p className="text-white font-medium text-sm">{image.alt}</p>
                    <span className="text-green-400 text-xs uppercase tracking-wider font-bold">{image.category}</span>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
