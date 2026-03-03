/*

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
  // Rwanda (10 packages)
  {
    id: 'rw-1',
    title: 'Volcanoes Gorilla Trekking',
    slug: 'volcanoes-gorilla-trekking',
    description: 'A once-in-a-lifetime encounter with the majestic mountain gorillas in their natural habitat.',
    duration: '3 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package1.jpg',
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
    id: 'rw-2',
    title: 'Golden Monkey Tracking',
    slug: 'golden-monkey-tracking',
    description: 'Track the rare and playful golden monkeys in the bamboo forests of Volcanoes National Park.',
    duration: '2 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package2.jpg',
    price: "$700",
    highlights: ["Rare Golden Monkeys", "Bamboo Forest Hike", "Volcano Views"],
    itinerary: [
      { day: 1, title: "Transfer to Volcanoes NP", description: "Drive from Kigali to Musanze. Afternoon visit to the Iby'Iwacu Cultural Village." },
      { day: 2, title: "Golden Monkey Tracking", description: "Morning trek to see the playful golden monkeys. Return to Kigali in the afternoon." }
    ]
  },
  {
    id: 'rw-3',
    title: 'Nyungwe Chimpanzee Trekking',
    slug: 'nyungwe-chimpanzee-trekking',
    description: 'Explore the ancient Nyungwe rainforest and trek to observe chimpanzees and other primates.',
    duration: '3 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package3.jpg',
    price: "$950",
    highlights: ["Chimpanzee Trekking", "Canopy Walkway", "Tea Plantation Visit"],
    itinerary: [
      { day: 1, title: "Journey to Nyungwe", description: "Travel south to the ancient Nyungwe Forest. Stop at the Royal Palace in Nyanza en route." },
      { day: 2, title: "Chimp Trek & Canopy Walk", description: "Early morning chimp trek followed by an exhilarating walk on the suspension bridge above the forest canopy." },
      { day: 3, title: "Return to Kigali", description: "Morning tea plantation tour before the scenic drive back to the capital." }
    ]
  },
  {
    id: 'rw-4',
    title: 'Akagera Big 5 Safari',
    slug: 'akagera-big-5-safari',
    description: 'Experience a classic savannah safari in Akagera National Park, home to lions, rhinos, and elephants.',
    duration: '2 Days',
    destination: 'Rwanda',
    experienceType: 'Wildlife',
    image: '/images/packages/package4.jpg',
    price: "$600",
    highlights: ["Game Drives", "Boat Safari on Lake Ihema", "Big 5 Sightings"],
    itinerary: [
      { day: 1, title: "Transfer & Boat Safari", description: "Drive to Akagera National Park. Afternoon boat cruise on Lake Ihema to see hippos and crocodiles." },
      { day: 2, title: "Full Day Game Drive", description: "Explore the northern plains in search of lions, rhinos, and elephants before returning to Kigali." }
    ]
  },
  {
    id: 'rw-5',
    title: 'Kigali City & Genocide Memorial',
    slug: 'kigali-city-tour',
    description: 'Discover the vibrant capital of Kigali and pay respects at the Kigali Genocide Memorial.',
    duration: '1 Day',
    destination: 'Rwanda',
    experienceType: 'Cultural',
    image: '/images/packages/package5.jpg',
    price: "$150",
    highlights: ["Genocide Memorial", "Kandt House", "Local Markets", "City Views"],
    itinerary: [
      { day: 1, title: "Kigali City Tour", description: "Visit the Genocide Memorial, tour the old and new parts of the city, and shop for crafts at Caplaki Village." }
    ]
  },
  {
    id: 'rw-6',
    title: 'Royal Heritage Tour',
    slug: 'royal-heritage-tour',
    description: 'Visit the King\'s Palace in Nyanza and the Ethnographic Museum to learn about Rwandan history.',
    duration: '1 Day',
    destination: 'Rwanda',
    experienceType: 'Cultural',
    image: '/images/packages/package6.jpg',
    price: "$200",
    highlights: ["King's Palace Replica", "Inyambo Cows", "Ethnographic Museum"],
    itinerary: [
      { day: 1, title: "Southern Heritage Loop", description: "Drive to Nyanza to visit the Royal Palace, see the traditional cows, and explore the National Museum in Huye." }
    ]
  },
  {
    id: 'rw-7',
    title: 'Iby\'Iwacu Cultural Village',
    slug: 'ibyiwacu-cultural-village',
    description: 'Immerse yourself in traditional Rwandan culture, dance, and daily life near Volcanoes National Park.',
    duration: '1 Day',
    destination: 'Rwanda',
    experienceType: 'Community-based',
    image: '/images/packages/package7.jpg',
    price: "$180",
    highlights: ["Traditional Dance", "Medicine Man Visit", "Local Archery"],
    itinerary: [
      { day: 1, title: "Cultural Immersion", description: "Spend the day at the Gorilla Guardians Village learning about Rwandan traditions, drumming, and daily life." }
    ]
  },
  {
    id: 'rw-8',
    title: 'Congo Nile Trail Hike',
    slug: 'congo-nile-trail-hike',
    description: 'A scenic multi-day hike along Lake Kivu, passing through tea plantations and local communities.',
    duration: '5 Days',
    destination: 'Rwanda',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package8.jpg',
    price: "$800",
    highlights: ["Lake Kivu Views", "Coffee Washing Stations", "Village Homestays"],
    itinerary: [
      { day: 1, title: "Start at Rubavu", description: "Begin the hike from Gisenyi/Rubavu, walking through scenic hills overlooking the lake." },
      { day: 2, title: "Coffee & Tea Route", description: "Hike through plantations and visit a local coffee washing station." },
      { day: 3, title: "Kinunu to Kibuye", description: "Continue south along the trail, enjoying interactions with local fishermen and farmers." },
      { day: 4, title: "Boat Transfer", description: "Relax your legs with a boat transfer to Kibuye." },
      { day: 5, title: "Relaxation & Return", description: "Morning relaxation at Lake Kivu before returning to Kigali." }
    ]
  },
  {
    id: 'rw-9',
    title: 'Mount Bisoke Hike',
    slug: 'mount-bisoke-hike',
    description: 'Challenge yourself with a hike to the summit of Mount Bisoke, featuring a beautiful crater lake.',
    duration: '1 Day',
    destination: 'Rwanda',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package9.jpg',
    price: "$300",
    highlights: ["Crater Lake", "Alpine Vegetation", "High Altitude Hike"],
    itinerary: [
      { day: 1, title: "Bisoke Summit Challenge", description: "Early morning transfer to the trailhead. Hike through different vegetation zones to the stunning crater lake at the top." }
    ]
  },
  {
    id: 'rw-10',
    title: 'Pfunda Tea Plantation Tour',
    slug: 'pfunda-tea-plantation',
    description: 'Walk through lush tea estates and learn about the tea-making process from crop to cup.',
    duration: 'Half Day',
    destination: 'Rwanda',
    experienceType: 'Community-based',
    image: '/images/packages/package10.jpg',
    price: "$120",
    highlights: ["Tea Picking", "Factory Tour", "Tea Tasting"],
    itinerary: [
      { day: 1, title: "Crop to Cup", description: "Walk through the tea estate, learn how to pick quality leaves, and see the processing at the factory." }
    ]
  },

  // Burundi (4 packages)
  {
    id: 'bi-1',
    title: 'Gishora Drum Sanctuary',
    slug: 'gishora-drum-sanctuary',
    description: 'Witness the powerful and UNESCO-recognized ritual dance of the Royal Drum of Burundi.',
    duration: '1 Day',
    destination: 'Burundi',
    experienceType: 'Cultural',
    image: '/images/packages/package11.jpg',
    price: "$250",
    highlights: ["Royal Drummers", "Ancient Rituals", "Gitega City"],
    itinerary: [
      { day: 1, title: "Sanctuary Visit", description: "Drive to Gitega and visit the Gishora Drum Sanctuary to witness the world-famous Burundian drummers." }
    ]
  },
  {
    id: 'bi-2',
    title: 'Rusizi National Park Boat Trip',
    slug: 'rusizi-national-park',
    description: 'Take a boat safari on the Rusizi River to see hippos, crocodiles, and diverse birdlife.',
    duration: 'Half Day',
    destination: 'Burundi',
    experienceType: 'Wildlife',
    image: '/images/packages/package12.jpg',
    price: "$180",
    highlights: ["River Safari", "Hippo Sightings", "Bird Watching"],
    itinerary: [
      { day: 1, title: "Rusizi Delta", description: "Morning boat trip on the Rusizi River where it enters Lake Tanganyika. Spot hippos and diverse water birds." }
    ]
  },
  {
    id: 'bi-3',
    title: 'Karera Waterfalls & Source of Nile',
    slug: 'karera-waterfalls',
    description: 'Visit the spectacular Karera Waterfalls and the southernmost source of the Nile River.',
    duration: '2 Days',
    destination: 'Burundi',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package13.jpg',
    price: "$400",
    highlights: ["Karera Waterfalls", "Source of the Nile", "Scenic Drive"],
    itinerary: [
      { day: 1, title: "Source of the Nile", description: "Visit the pyramid marking the southernmost source of the Nile at Rutovu." },
      { day: 2, title: "Karera Waterfalls", description: "Hike around the beautiful Karera waterfalls before returning to Bujumbura." }
    ]
  },
  {
    id: 'bi-4',
    title: 'Bujumbura City Tour',
    slug: 'bujumbura-city-tour',
    description: 'Explore the shores of Lake Tanganyika and the monuments of Bujumbura.',
    duration: '1 Day',
    destination: 'Burundi',
    experienceType: 'Cultural',
    image: '/images/packages/package14.jpg',
    price: "$150",
    highlights: ["Lake Tanganyika", "Livingstone Rock", "City Monuments"],
    itinerary: [
      { day: 1, title: "Bujumbura Highlights", description: "Visit the Independence Monument, the Livingstone-Stanley rock, and relax on the shores of Lake Tanganyika." }
    ]
  },

  // Uganda (4 packages)
  {
    id: 'ug-1',
    title: 'Bwindi Impenetrable Forest Gorillas',
    slug: 'bwindi-gorillas',
    description: 'Trek into the dense Bwindi forest for an unforgettable encounter with mountain gorillas.',
    duration: '3 Days',
    destination: 'Uganda',
    experienceType: 'Wildlife',
    image: '/images/packages/package15.jpg',
    price: "$1,400",
    highlights: ["Gorilla Trekking", "Batwa Experience", "Impenetrable Forest"],
    itinerary: [
      { day: 1, title: "Transfer to Bwindi", description: "Drive or fly to Bwindi Impenetrable Forest National Park." },
      { day: 2, title: "Gorilla Encounter", description: "Trek through the thick forest to find and observe a gorilla family." },
      { day: 3, title: "Departure", description: "Transfer back to Entebbe or Kigali for your flight out." }
    ]
  },
  {
    id: 'ug-2',
    title: 'Queen Elizabeth National Park',
    slug: 'queen-elizabeth-safari',
    description: 'See tree-climbing lions and cruise the Kazinga Channel in one of Uganda\'s most popular parks.',
    duration: '3 Days',
    destination: 'Uganda',
    experienceType: 'Wildlife',
    image: '/images/packages/package16.jpg',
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
    title: 'Murchison Falls Adventure',
    slug: 'murchison-falls',
    description: 'Witness the powerful Murchison Falls and enjoy game drives in the largest national park in Uganda.',
    duration: '3 Days',
    destination: 'Uganda',
    experienceType: 'Nature / hiking',
    image: '/images/packages/package16.jpg',
    price: "$1,200",
    highlights: ["Murchison Falls", "Nile Boat Safari", "Big Game Viewing"],
    itinerary: [
      { day: 1, title: "Drive to Murchison", description: "Travel to Murchison Falls NP, stopping at the Ziwa Rhino Sanctuary." },
      { day: 2, title: "Falls & Game Drive", description: "Morning game drive. Afternoon boat trip to the base of the powerful falls." },
      { day: 3, title: "Top of Falls & Return", description: "Hike to the top of the falls for a spectacular view before driving back to Kampala." }
    ]
  },
  {
    id: 'ug-4',
    title: 'Batwa Cultural Experience',
    slug: 'batwa-culture',
    description: 'Learn about the ancient traditions and forest life of the Batwa people.',
    duration: '1 Day',
    destination: 'Uganda',
    experienceType: 'Cultural',
    image: '/images/packages/package17.jpg',
    price: "$200",
    highlights: ["Forest Heritage", "Traditional Music", "Ancient Skills"],
    itinerary: [
      { day: 1, title: "Batwa Trail", description: "Walk with Batwa guides to learn about their ancient life in the forest, medicinal plants, and hunting techniques." }
    ]
  },
  // Kenya (1 package)
  {
    id: 'ke-1',
    title: 'Discover Kenya - 7 Nights / 8 Days',
    slug: 'kenya-7n-8d-safari',
    description: 'This carefully designed safari combines wildlife viewing, scenic landscapes, and cultural experiences, all enjoyed in a private 4x4 Safari Land Cruiser with a professional driver-guide.',
    duration: '7 Nights / 8 Days',
    destination: 'Kenya',
    experienceType: 'Wildlife',
    image: '/images/packages/kenya-1.jpg',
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
    title: 'Zanzibar Explorer - 7 Days / 6 Excursions',
    slug: 'zanzibar-7d-6-excursions',
    description: 'A week of island adventures in Zanzibar with day trips to spice farms, Prison Island, Safari Blue, Jozani Forest, Mnemba Island and a Mikumi safari.',
    duration: '7 Days',
    destination: 'Tanzania',
    experienceType: 'Wildlife',
    image: '/images/packages/tanzania-1.jpg',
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
  }
];

*/