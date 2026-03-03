export interface Destination {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  highlights: string[];
}

export const destinations: Destination[] = [
  {
    id: 'd-1',
    name: 'Volcanoes National Park',
    country: 'Rwanda',
    description: 'Home to the endangered mountain gorillas and spectacular volcanic landscapes.',
    image: '/images/destinations/destination1.jpg',
    highlights: ['Mountain Gorillas', 'Hiking', 'Scenic Views'],
  },
  {
    id: 'd-2',
    name: 'Nyungwe Forest National Park',
    country: 'Rwanda',
    description: 'Dense rainforest perfect for chimpanzee tracking and bird watching adventures.',
    image: '/images/destinations/destination2.jpg',
    highlights: ['Chimpanzees', 'Canopy Walk', 'Bird Watching'],
  },
  {
    id: 'd-3',
    name: 'Lake Kivu',
    country: 'Rwanda',
    description: 'Serene lakeside destination offering relaxation and water activities.',
    image: '/images/destinations/destination3.jpg',
    highlights: ['Lake Views', 'Water Sports', 'Beaches'],
  },
  {
    id: 'd-4',
    name: 'Akagera National Park',
    country: 'Rwanda',
    description: 'Rwanda\'s largest national park featuring diverse wildlife and scenic savannas.',
    image: '/images/destinations/destination4.jpg',
    highlights: ['Big Five', 'Safari', 'Wildlife Viewing'],
  },
  {
    id: 'd-5',
    name: 'Serengeti National Park',
    country: 'Tanzania',
    description: 'World-renowned safari destination featuring the Great Migration.',
    image: '/images/destinations/destination5.jpg',
    highlights: ['Great Migration', 'Big Five', 'Photography'],
  },
  {
    id: 'd-6',
    name: 'Mount Kilimanjaro',
    country: 'Tanzania',
    description: 'Africa\'s highest peak offering challenging trekking experiences.',
    image: '/images/destinations/destination6.jpg',
    highlights: ['Mountain Trekking', 'Scenic Vistas', 'Adventure'],
  },
  {
    id: 'd-7',
    name: 'Kigali city',
    country: 'Rwanda',
    description: 'Rwanda\'s vibrant capital city with rich cultural heritage and memorial sites.',
    image: '/images/destinations/destination7.jpg',
    highlights: ['Culture', 'History', 'Urban Experience'],
  },
  {
    id: 'd-8',
    name: 'Zanzibar island',
    country: 'Tanzania',
    description: 'Exotic island paradise known for pristine beaches and spice heritage.',
    image: '/images/destinations/destination8.jpg',
    highlights: ['Beaches', 'Island Life', 'Snorkeling'],
  },
];

export const countries = Array.from(new Set(destinations.map(d => d.country)));
