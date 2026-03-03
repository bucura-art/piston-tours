export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQItem[] = [
  {
    question: "Do I need a visa to visit Rwanda?",
    answer: "Yes, most visitors need a visa. You can obtain a 30-day tourist visa upon arrival at Kigali International Airport or apply online through the Irembo platform. Citizens of the African Union, Commonwealth, and La Francophonie can get a free visa on arrival.",
    category: "Travel Requirements"
  },
  {
    question: "Is it safe to travel to Rwanda?",
    answer: "Rwanda is considered one of the safest countries in Africa. Crime rates are low, and locals are welcoming. However, as with any travel, it's advisable to take standard precautions and follow your guide's instructions.",
    category: "Safety & Health"
  },
  {
    question: "What vaccinations do I need?",
    answer: "Yellow Fever vaccination is mandatory for travelers arriving from countries with risk of yellow fever transmission. We also recommend consulting your doctor for other standard vaccinations like Hepatitis A & B, Typhoid, and Tetanus. Malaria prophylaxis is also recommended.",
    category: "Safety & Health"
  },
  {
    question: "What is the best time to visit for Gorilla Trekking?",
    answer: "Gorilla trekking can be done year-round, but the best time is during the dry seasons: June to September and mid-December to February. The trails are easier to navigate during these months.",
    category: "Planning"
  },
  {
    question: "What should I pack for a safari?",
    answer: "Pack light, neutral-colored clothing (khaki, green, beige). Essential items include: sturdy hiking boots, a waterproof jacket, long trousers/sleeves (for trekking), insect repellent, sunscreen, a hat, and a good camera.",
    category: "Packing"
  },
  {
    question: "How do I pay for my trip?",
    answer: "We accept payments via bank transfer. A deposit is required to secure your booking (especially for gorilla permits), with the balance due before the start of your trip. We do not currently process online credit card payments directly on the website.",
    category: "Payment"
  },
  {
    question: "Can I drive myself?",
    answer: "Yes, we offer self-drive car rentals. However, for the best experience, especially in national parks, we recommend hiring one of our experienced driver-guides who know the terrain and wildlife habits.",
    category: "Services"
  },
  {
    question: "What is included in the package price?",
    answer: "Generally, our packages include accommodation, transport in a 4x4 vehicle, services of a professional guide, park entrance fees, and specified activities. International flights, visas, personal insurance, and tips are usually excluded.",
    category: "Payment"
  }
];