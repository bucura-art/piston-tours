export interface Package {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration: string;
  destination: 'Rwanda' | 'Uganda' | 'Burundi' | 'Kenya' | 'Tanzania';
  experienceType: 'Wildlife' | 'Cultural' | 'Community-based' | 'Nature / hiking';
  image: string;
  isFeatured?: boolean;
  price: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
}

export const packages: Package[] = [
  // Rwanda (5 packages)
  {
    id: 'rw-1',
    title: 'Rwanda Grand Tour - 10 Days',
    slug: 'rwanda-grand-tour-10-days',
    description: 'An immersive 10-day journey through Rwanda\'s most iconic destinations: Akagera safaris, Volcanoes gorilla trekking, serene Twin Lakes, and Nyungwe chimpanzee treks.',
    duration: '10 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package1-rwanda.jpg',
    isFeatured: true,
    price: "$4,500",
    highlights: [
      'Akagera National Park game drives & boat safari',
      'Mountain gorilla trekking permit included',
      'Golden monkey tracking',
      'Twin Lakes scenic boat cruises',
      'Nyungwe canopy walk & chimpanzee trek',
      'Kigali Genocide Memorial & cultural experiences',
      'Luxury lodge accommodation throughout',
      'Private 4x4 transport with professional guide'
    ],
    itinerary: [
      { day: 1, title: 'Kigali to Akagera National Park', description: 'Depart Kigali, optional visit to Kigali Genocide Memorial. Afternoon game drive or boat safari in Akagera. Overnight at Rukinga Safari Lodge or Akagera Game Lodge.' },
      { day: 2, title: 'Akagera National Park Full Day', description: 'Morning game drive or nature walk. Afternoon leisure or additional wildlife viewing. Overnight at Rukinga Safari Lodge or Akagera Game Lodge.' },
      { day: 3, title: 'Akagera to Volcanoes National Park', description: 'Morning departure for Volcanoes (4-5 hours drive). Afternoon check-in, briefing, and preparation for gorilla trek. Overnight at Sabyinyo Silverback Lodge or Virunga Lodge.' },
      { day: 4, title: 'Volcanoes National Park - Gorilla Trekking', description: 'Morning gorilla trekking adventure in the forest. Afternoon golden monkey trek or cultural village visit. Overnight at Sabyinyo Silverback Lodge or Virunga Lodge.' },
      { day: 5, title: 'Twin Lakes - Lake Burera & Lake Ruhondo', description: 'Visit the scenic Twin Lakes (1-2 hours from Volcanoes). Boat cruise, hiking, and spectacular views. Overnight at Lake Burera Resort or Gourmand Ruhondo.' },
      { day: 6, title: 'Twin Lakes to Nyungwe National Park', description: 'Depart for Nyungwe (4-5 hours), stop at Ethnographic Museum in Huye. Afternoon canopy walk or forest exploration. Overnight at Nyungwe Forest Lodge or One&Only Gorilla Harambe.' },
      { day: 7, title: 'Nyungwe National Park Exploration', description: 'Morning chimpanzee trek or forest walk. Afternoon birdwatching or additional nature exploration. Overnight at Nyungwe Forest Lodge or One&Only Gorilla Harambe.' },
      { day: 8, title: 'Nyungwe Adventures - Full Day', description: 'Waterfall hike, canopy walk, or cultural community visits. Overnight at Nyungwe Forest Lodge or One&Only Gorilla Harambe.' },
      { day: 9, title: 'Nyungwe Relaxation & Final Exploration', description: 'Optional additional activities or leisure time to enjoy the forest ambiance. Overnight at Nyungwe Forest Lodge or One&Only Gorilla Harambe.' },
      { day: 10, title: 'Nyungwe to Kigali Departure', description: 'Depart Nyungwe for Kigali (4-5 hours). Visit Kigali Art Centre or Candide Art Studio, explore the city. Depart for your onward flight.' }
    ]
  },
    {
    id: 'rw-2',
    title: '3 Days Hiking Mountain Bisoke and Kalisimbi',
    slug: '3-days-hiking-mountain-bisoke-and-kalisimbi',
    description: 'A challenging 3-day adventure hiking both Mount Bisoke and Mount Kalisimbi, including camping on the mountain.',
    duration: '3 Days',
    destination: 'Rwanda',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package2-rwanda.jpg',
    price: "$300",
    highlights: ["Mount Bisoke Hike", "Mount Kalisimbi Hike", "Camping", "Volcanoes National Park"],
    itinerary: [
      { day: 1, title: "Mount Bisoke Hike", description: "Pick up from Sabyinyo Guest House in Musanze to Volcanoes National Park headquarters at 6:30 AM for Mount Bisoke hiking. Return to Sabyinyo Guest House around 3:00 PM for lunch and dinner." },
      { day: 2, title: "Start of Mount Kalisimbi Hike", description: "Pick up from Sabyinyo Guest House to Volcanoes National Park headquarters at 6:30 AM after breakfast. Begin the hike to Mount Kalisimbi where we will camp for the night." },
      { day: 3, title: "Kalisimbi Summit & Return", description: "After camping and completing the Mount Kalisimbi hike, return to the accommodation to check out." }
    ]
  },
  {
    id: 'rw-3',
    title: '3 days volcanoes Gorilla Trekking',
    slug: 'volcanoes-gorilla-trekking',
    description: 'A once-in-a-lifetime encounter with the majestic mountain gorillas in their natural habitat.',
    duration: '3 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package3-rwanda.jpg',
    isFeatured: true,
    price: "$1,500",
    highlights: ["Gorilla Trekking Permit Included", "Visit Twin Lakes", "Cultural Village Tour", "Luxury Lodge Stay"],
    itinerary: [
      { day: 1, title: "Arrival & Transfer to Musanze", description: "Arrive in Kigali, meet your guide, and enjoy a scenic drive to the Volcanoes National Park region. Evening relaxation at your lodge." },
      { day: 2, title: "Gorilla Trekking Adventure", description: "The highlight of your trip. Trek into the dense forest to spend one magical hour with a habituated gorilla family." },
      { day: 3, title: "Golden Monkeys & Departure", description: "Optional golden monkey tracking or cultural village visit before transferring back to Kigali for your flight." }
    ]
  },
  {
    id: 'rw-4',
    title: '3 days golden monkey trekking',
    slug: 'golden-monkey-tracking',
    description: 'Track the rare and playful golden monkeys in the bamboo forests of Volcanoes National Park.',
    duration: '2 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package4-rwanda.jpg',
    price: "$700",
    highlights: ["Rare Golden Monkeys", "Bamboo Forest Hike", "Volcano Views"],
    itinerary: [
      { day: 1, title: "Transfer to Volcanoes NP", description: "Drive from Kigali to Musanze. Afternoon visit to the Iby'Iwacu Cultural Village." },
      { day: 2, title: "Golden Monkey Tracking", description: "Morning trek to see the playful golden monkeys. Return to Kigali in the afternoon." }
    ]
  },
  {
    id: 'rw-5',
    title: '1 day Kigali city tour',
    slug: 'kigali-city-tour',
    description: 'Discover the vibrant capital of Kigali and pay respects at the Kigali Genocide Memorial.',
    duration: '1 Day',
    destination: 'Rwanda',
    experienceType: 'Cultural',
    image: '/images/packages/package5-rwanda.jpg',
    price: "$150",
    highlights: ["Genocide Memorial", "Kandt House", "Local Markets", "City Views"],
    itinerary: [
      { day: 1, title: "Kigali City Tour", description: "Visit the Genocide Memorial, tour the old and new parts of the city, and shop for crafts at Caplaki Village." }
    ]
  },
    // Burundi (1 package)
  {
    id: 'bi-1',
    title: 'Burundi Grand Tour - 10 Days',
    slug: 'burundi-grand-tour-10-days',
    description: 'An immersive 10-day journey through Burundi exploring national parks, cultural heritage, scenic lakes, and traditional village experiences.',
    duration: '10 Days',
    destination: 'Burundi',
    experienceType: 'Wildlife',
    image: '/images/packages/package1-burundi.jpg',
    isFeatured: true,
    price: "$3,500",
    highlights: [
      'Bujumbura city tour & Rusizi National Park',
      'Kibira National Park forest trekking & primates',
      'Gitega Drum Sanctuary & traditional drumming',
      'Karera Waterfalls & scenic hiking',
      'Lake Tanganyika boat cruises & water sports',
      'Living Museum of Bujumbura',
      'Craft villages & local markets',
      'Professional guide & 4x4 transport throughout'
    ],
    itinerary: [
      { day: 1, title: 'Bujumbura Arrival & City Tour', description: 'Arrive in Bujumbura, visit Living Museum of Bujumbura. Afternoon explore city and Rusizi National Park for hippo viewing. Overnight at Hotel Club du Lac or Royal Palace Hotel.' },
      { day: 2, title: 'Bujumbura to Kibira National Park', description: 'Morning drive to Kibira (3-4 hours). Forest trek or primate tracking. Afternoon birdwatching and park exploration. Overnight at Kibira Eco-Lodge or Hotel Horizon.' },
      { day: 3, title: 'Kibira National Park Full Day', description: 'Morning trekking and primate tracking. Afternoon explore local villages and relax. Overnight at Kibira Eco-Lodge or Hotel Horizon.' },
      { day: 4, title: 'Kibira to Gitega', description: 'Depart Kibira, visit Gitega National Museum. Explore Gitega town and cultural sites. Overnight at Hotel Le Bon Samaritain or Auberge de Gitega.' },
      { day: 5, title: 'Gitega - Cultural Heritage', description: 'Visit Gitega Drum Sanctuary for traditional drumming performances. Explore local markets and craft villages. Overnight at Hotel Le Bon Samaritain or Auberge de Gitega.' },
      { day: 6, title: 'Gitega to Rutana', description: 'Drive to Rutana, visit spectacular Karera Waterfalls. Hiking and scenic views. Overnight at Rutana Lodge or Hotel des Chutes.' },
      { day: 7, title: 'Rutana to Lake Tanganyika', description: 'Drive to Lake Tanganyika beach. Boat cruise and visit to fisherman villages. Water activities and beachside relaxation. Overnight at Lake Tanganyika Beach Hotel or Tanganyika Lodge.' },
      { day: 8, title: 'Lake Tanganyika - Full Day Adventure', description: 'Water sports, snorkeling, or island exploration. Relax on beaches or visit nearby villages. Overnight at Lake Tanganyika Beach Hotel or Tanganyika Lodge.' },
      { day: 9, title: 'Lake Tanganyika to Bujumbura', description: 'Return to Bujumbura (4-5 hours). Afternoon explore city markets, shops, or relax. Overnight at Hotel Club du Lac or Royal Palace Hotel.' },
      { day: 10, title: 'Departure', description: 'Morning final preparations. Depart Bujumbura for airport transfer.' }
    ]
  },
  // Uganda (3 packages)
   {
    id: 'ug-1',
    title: 'Uganda Grand Adventure - 10 Days',
    slug: 'uganda-grand-adventure-10-days',
    description: 'An epic 10-day adventure combining white water rafting thrills, wildlife encounters, and primate tracking across Uganda\'s most spectacular destinations.',
    duration: '10 Days',
    destination: 'Uganda',
    experienceType: 'Wildlife',
    image: '/images/packages/package1-uganda.jpg',
    isFeatured: true,
    price: "$4,200",
    highlights: [
      'Jinja white water rafting',
      'Shoebills bird watching',
      'Murchison Falls top of falls hike',
      'Ziwa rhino sanctuary',
      'Kibale chimpanzee trekking',
      'Bigodi wetland exploration',
      'Queen Elizabeth boat cruise',
      'Crater lake visit',
      'Bwindi mountain gorilla tracking',
      'Lake Bunyonyi scenic beauty'
    ],
    itinerary: [
      { day: 1, title: 'Airport Pickup to Jinja', description: 'Airport transfer to Jinja. Delicious lunch. Shoebill viewing. Overnight at hotel in Jinja.' },
      { day: 2, title: 'Jinja - White Water Rafting', description: 'Morning breakfast. White water rafting adventure. Delicious lunch. Afternoon white water rafting. Overnight in Jinja.' },
      { day: 3, title: 'Jinja to Murchison Falls National Park', description: 'Early morning breakfast. Transfer to Murchison Falls. Stop at Ziwa Rhino Sanctuary. Delicious lunch. Visit the top of the falls. Overnight at hotel in Murchison.' },
      { day: 4, title: 'Murchison to Kibale National Park', description: 'Early morning breakfast. Morning game drive in Murchison. Transfer to Kibale. Delicious lunch. Overnight at hotel in Kibale.' },
      { day: 5, title: 'Kibale National Park - Chimp Tracking', description: 'Morning breakfast. Chimpanzee tracking adventure. Delicious lunch. Bigodi wetland exploration. Overnight at hotel in Kibale.' },
      { day: 6, title: 'Kibale to Queen Elizabeth National Park', description: 'Morning breakfast. Transfer to Queen Elizabeth (Kasenyi sector). Delicious lunch. Boat cruise on Kazinga Channel. Overnight at hotel in Queen Elizabeth.' },
      { day: 7, title: 'Queen Elizabeth National Park - Game Drive', description: 'Morning breakfast. Morning game drive. Delicious lunch. Visit the crater lake. Overnight at hotel in Queen Elizabeth.' },
      { day: 8, title: 'Queen Elizabeth to Bwindi National Park', description: 'Morning breakfast. Transfer to Ishasha sector. Game drive. Delicious lunch. Transfer to Bwindi. Overnight at hotel in Bwindi.' },
      { day: 9, title: 'Bwindi to Lake Bunyonyi - Gorilla Tracking', description: 'Early morning breakfast. Transfer to UWA offices for briefing. Jungle hike for mountain gorilla tracking. Delicious lunch. Transfer to Lake Bunyonyi. Overnight at Bunyonyi.' },
      { day: 10, title: 'Lake Bunyonyi to Kigali Departure', description: 'Morning activities at Lake Bunyonyi. Transfer to Kigali for onward travel or airport departure.' }
    ]
  },
  {
    id: 'ug-2',
    title: '3 days Queen Elizabeth National Park adventure',
    slug: 'queen-elizabeth-safari',
    description: 'See tree-climbing lions and cruise the Kazinga Channel in one of Uganda\'s most popular parks.',
    duration: '3 Days',
    destination: 'Uganda',
    experienceType: 'Wildlife',
    image: '/images/packages/package2-uganda.jpg',
    price: "$1,100",
    highlights: ["Tree Climbing Lions", "Kazinga Channel Cruise", "Game Drives"],
    itinerary: [
      { day: 1, title: "Arrival in QENP", description: "Transfer to Queen Elizabeth National Park with a game drive en route." },
      { day: 2, title: "Game Drive & Boat Cruise", description: "Morning game drive to see lions and elephants. Afternoon boat cruise on the Kazinga Channel." },
      { day: 3, title: "Chimps & Departure", description: "Optional chimp tracking in Kyambura Gorge before departure." }
    ]
  },
  {
    id: 'ug-3',
    title: '3 days Murchison Falls Adventure',
    slug: 'murchison-falls',
    description: 'Witness the powerful Murchison Falls and enjoy game drives in the largest national park in Uganda.',
    duration: '3 Days',
    destination: 'Uganda',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package3-uganda.jpg',
    price: "$1,200",
    highlights: ["Murchison Falls", "Nile Boat Safari", "Big Game Viewing"],
    itinerary: [
      { day: 1, title: "Drive to Murchison", description: "Travel to Murchison Falls NP, stopping at the Ziwa Rhino Sanctuary." },
      { day: 2, title: "Falls & Game Drive", description: "Morning game drive. Afternoon boat trip to the base of the powerful falls." },
      { day: 3, title: "Top of Falls & Return", description: "Hike to the top of the falls for a spectacular view before driving back to Kampala." }
    ]
  },
  // Kenya (1 package)
  {
    id: 'ke-1',
    title: 'Kenya grand tour - 8 Days',
    slug: 'kenya-7n-8d-safari',
    description: 'This carefully designed safari combines wildlife viewing, scenic landscapes, and cultural experiences, all enjoyed in a private 4x4 Safari Land Cruiser with a professional driver-guide.',
    duration: '7 Nights / 8 Days',
    destination: 'Kenya',
    experienceType: 'Wildlife',
    image: '/images/packages/package1-kenya.jpg',
    price: "$2,200",
    highlights: [
      'Private 4x4 Safari Land Cruiser',
      'Pop-up roof for game viewing',
      'Cooler box, charging ports & radio communication',
      'Professional English-speaking driver-guide'
    ],
    itinerary: [
      { day: 1, title: 'Arrival in Nairobi – Nairobi City Tour', description: 'City highlights including museums, cultural sites, and markets. Overnight at Eka Hotel.' },
      { day: 2, title: 'Nairobi – Lake Elementaita', description: 'Scenic drive via the Great Rift Valley. Overnight at Elementaita Lodge.' },
      { day: 3, title: 'Lake Naivasha & Hell\'s Gate National Park', description: 'Boat ride on Lake Naivasha (optional), walking safari and cycling at Hell\'s Gate. Overnight at Elementaita Lodge.' },
      { day: 4, title: 'Lake Elementaita – Masai Mara', description: 'Drive to Masai Mara with afternoon game drive. Overnight at a Masai Mara lodge/camp.' },
      { day: 5, title: 'Masai Mara – Full Day Game Drives', description: 'Morning and afternoon game drives. Optional Maasai village visit or hot air balloon safari.' },
      { day: 6, title: 'Masai Mara – Full Day', description: 'Extended wildlife viewing including the Mara River and big cat territories.' },
      { day: 7, title: 'Masai Mara – Nairobi', description: 'Return to Nairobi. Overnight at Eka Hotel.' },
      { day: 8, title: 'Departure', description: 'Transfer to the airport for onward flight.' }
    ]
  }
  ,
  // Tanzania (1 package)
  {
    id: 'tz-1',
    title: 'Tanzania zanzibar grand tour - 7 Days',
    slug: 'zanzibar-7d-6-excursions',
    description: 'A week of island adventures in Zanzibar with day trips to spice farms, Prison Island, Safari Blue, Jozani Forest, Mnemba Island and a Mikumi safari.',
    duration: '7 Days',
    destination: 'Tanzania',
    experienceType: 'Wildlife',
    image: '/images/packages/package1-tanzania.jpg',
    price: "$1,500",
    highlights: [
      'Spice Farm & Stone Town tour',
      'Prison Island giant tortoises',
      'Safari Blue & snorkeling',
      'Jozani Forest and The Rock photo stop',
      'Mnemba Island & Baraka Aquarium',
      'Mikumi day safari'
    ],
    itinerary: [
      { day: 1, title: 'Arrival - Transfer to Hotel', description: 'Transfer from the airport to your hotel and relax for the evening.' },
      { day: 2, title: 'Spice Tour + Prison Island & Stone Town', description: 'Pick up at 8:30am for a spice farm tour with lunch, then boat to Prison Island to see giant tortoises. Return to Stone Town for a guided walk of historical sites including the Old Fort and House of Wonders.' },
      { day: 3, title: 'Safari Blue', description: 'Full day dhow trip from Fumba Beach to the Blue Lagoon for swimming, sandbank relaxation, snorkeling and a seafood lunch.' },
      { day: 4, title: 'Jozani Forest + Swahili Cave + The Rock', description: 'Visit Jozani Forest to see red colobus monkeys and mangroves, swim at Swahili Cave, and stop for photos at The Rock Restaurant.' },
      { day: 5, title: 'Mikumi Day Trip Safari', description: 'Early transfer and flight to Mikumi for a jeep game drive, breakfast and lunch inside the park, then return to Zanzibar in the evening.' },
      { day: 6, title: 'Mnemba Island + Baraka Aquarium & Sunset Cruise', description: 'Boat to Mnemba Island for dolphin spotting and swimming, visit Baraka Aquarium to swim with turtles, then sunset at Kendwa before returning to the hotel.' },
      { day: 7, title: 'Departure', description: 'Transfer from hotel to the airport for your onward flight.' }
    ]
  },
];