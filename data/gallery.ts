export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'Wildlife' | 'Nature' | 'Culture' | 'City';
  width: number;
  height: number;
}

export const galleryImages: GalleryImage[] = [
  { id: '1', src: '/images/gallery/gallery1.jpg', alt: 'Mountain Gorilla in the mist', category: 'Wildlife', width: 1200, height: 800 },
  { id: '2', src: '/images/gallery/gallery2.jpg', alt: 'Scenic view of Lake Kivu', category: 'Nature', width: 1200, height: 900 },
  { id: '3', src: '/images/gallery/gallery3.jpg', alt: 'Traditional Intore Dancers', category: 'Culture', width: 800, height: 1200 },
  { id: '4', src: '/images/gallery/gallery4.jpg', alt: 'waterfalls in Akagera National Park', category: 'Wildlife', width: 1200, height: 800 },
  { id: '5', src: '/images/gallery/gallery5.jpg', alt: 'Canopy Walkway in Nyungwe Forest', category: 'Nature', width: 1200, height: 900 },
  { id: '6', src: '/images/gallery/gallery6.jpg', alt: 'Tea Plantations in the hills', category: 'Nature', width: 1000, height: 1500 },
  { id: '7', src: '/images/gallery/gallery7.jpg', alt: 'Golden Monkey', category: 'Wildlife', width: 1200, height: 800 },
  { id: '8', src: '/images/gallery/gallery8.jpg', alt: 'Congo Nile-Trail', category: 'Nature', width: 1200, height: 800 },
  { id: '9', src: '/images/gallery/gallery9.jpg', alt: 'Beautifull waterfalls in the hills', category: 'Nature', width: 800, height: 1200 },
  { id: '10', src: '/images/gallery/gallery10.jpg', alt: 'Zebras in forest', category: 'Wildlife', width: 1200, height: 800 },
  { id: '11', src: '/images/gallery/gallery11.jpg', alt: '4x4 Safari Land Cruiser', category: 'Culture', width: 1200, height: 900 },
  { id: '12', src: '/images/gallery/gallery12.jpg', alt: 'Sitting on top of mount Bisoke which hase crater lake', category: 'Culture', width: 1200, height: 900 },
];