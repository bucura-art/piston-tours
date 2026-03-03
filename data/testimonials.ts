export interface Testimonial {
  id: string;
  surname: string;
  location: string;
  review: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't-1',
    surname: 'Thompson',
    location: 'United Kingdom',
    review: 'An incredible experience! The gorilla trekking was well organized and our guide was knowledgeable and friendly.',
    image: '/images/reviews/review1.jpg',
  },
  {
    id: 't-2',
    surname: 'Garcia',
    location: 'Spain',
    review: 'Piston Tours made our trip to Rwanda unforgettable. From package customization to the safari planning, everything was perfect.',
    image: '/images/reviews/review2.jpg',
  },
  {
    id: 't-3',
    surname: 'Muller',
    location: 'Germany',
    review: 'Piston tour guides are professional and experienced. I enjoyed the view at Kigali convention center. Highly recommended!',
    image: '/images/reviews/review3.jpg',
  },
  {
    id: 't-4',
    surname: 'Johnson',
    location: 'USA',
    review: 'The cultural tour in Kigali was eye-opening. Our guide shared so much history and insight. Thank you Piston Tours!',
    image: '/images/reviews/review4.jpg',
  },
  {
    id: 't-5',
    surname: 'Dubois',
    location: 'France',
    review: 'Excellent value for money. We did the Akagera safari and saw lions and elephants. A magical day.',
    image: '/images/reviews/review5.jpg',
  },
];