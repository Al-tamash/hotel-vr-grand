/**
 * HOTEL VR GRAND - Data File
 * 
 * This file contains all the static data for the hotel website.
 * Update this file to change room information, services, testimonials, etc.
 */

// Hotel contact information
export const hotelInfo = {
  name: 'HOTEL VR GRAND',
  tagline: 'Experience Luxury in the Heart of Bhadrachalam',
  phone: '+91 91540 41125',
  phoneRaw: '919154041125',
  email: 'info@hotelvrgrand.com',
  address: {
    street: 'Ramalayam Street',
    city: 'Bhadrachalam',
    state: 'Telangana',
    pincode: '507111',
    country: 'India',
    full: 'Ramalayam Street, Bhadrachalam, Telangana 507111, India',
  },
  googleMapsLink: 'https://maps.app.goo.gl/224pcMj8eBYcxsvr8',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.4651!2d80.8859!3d17.6682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQwJzA1LjUiTiA4MMKwNTMnMDkuMiJF!5e0!3m2!1sen!2sin!4v1234567890',
  whatsappLink: 'https://wa.me/919154041125',
  socialLinks: {
    facebook: 'https://facebook.com/hotelvrgrand',
    instagram: 'https://instagram.com/hotelvrgrand',
    twitter: 'https://twitter.com/hotelvrgrand',
  },
};

// Room types with details
export interface Room {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  priceLabel: string;
  capacity: number;
  bedType: string;
  size: string;
  amenities: string[];
  images: string[];
  featured: boolean;
}

export const rooms: Room[] = [
  {
    id: '1',
    slug: 'deluxe-room',
    name: 'Deluxe Room',
    shortDescription: 'Comfortable and spacious room with modern amenities',
    description: 'Our Deluxe Room offers a perfect blend of comfort and elegance. Featuring premium bedding, modern amenities, and a serene ambiance, this room is ideal for both business and leisure travelers. Enjoy stunning views of the city while relaxing in style.',
    price: 3500,
    priceLabel: '₹3,500/night',
    capacity: 2,
    bedType: 'King Size Bed',
    size: '300 sq ft',
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      'LCD TV',
      'Mini Refrigerator',
      'Tea/Coffee Maker',
      'Attached Bathroom',
      '24-Hour Room Service',
      'Daily Housekeeping',
    ],
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&h=800&fit=crop',
    ],
    featured: true,
  },
  {
    id: '2',
    slug: 'super-deluxe-room',
    name: 'Super Deluxe Room',
    shortDescription: 'Upgraded luxury with premium furnishings and extra space',
    description: 'Step into luxury with our Super Deluxe Room. This spacious accommodation features premium furnishings, enhanced amenities, and a dedicated work area. Perfect for guests who seek an elevated experience with all modern comforts.',
    price: 4500,
    priceLabel: '₹4,500/night',
    capacity: 2,
    bedType: 'King Size Bed',
    size: '400 sq ft',
    amenities: [
      'Air Conditioning',
      'High-Speed Wi-Fi',
      '42" Smart TV',
      'Mini Refrigerator',
      'Tea/Coffee Maker',
      'Work Desk',
      'Bathtub',
      'Premium Toiletries',
      '24-Hour Room Service',
      'Daily Housekeeping',
    ],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&h=800&fit=crop',
    ],
    featured: true,
  },
  {
    id: '3',
    slug: 'executive-suite',
    name: 'Executive Suite',
    shortDescription: 'Premium suite with separate living area and luxury amenities',
    description: 'Our Executive Suite represents the pinnacle of comfort and sophistication. Featuring a separate living area, premium furnishings, and exclusive amenities, this suite is designed for discerning guests who expect nothing but the best.',
    price: 6500,
    priceLabel: '₹6,500/night',
    capacity: 3,
    bedType: 'King Size Bed + Sofa Bed',
    size: '550 sq ft',
    amenities: [
      'Central Air Conditioning',
      'High-Speed Wi-Fi',
      '55" Smart TV',
      'Refrigerator',
      'Espresso Machine',
      'Executive Work Desk',
      'Separate Living Area',
      'Jacuzzi Bathtub',
      'Premium Toiletries',
      'Bathrobe & Slippers',
      '24-Hour Butler Service',
      'Complimentary Breakfast',
    ],
    images: [
      'https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&h=800&fit=crop',
    ],
    featured: true,
  },
  {
    id: '4',
    slug: 'family-room',
    name: 'Family Room',
    shortDescription: 'Spacious room perfect for families with children',
    description: 'Our Family Room is thoughtfully designed to accommodate families comfortably. With ample space, two comfortable beds, and family-friendly amenities, it provides the perfect home away from home for your loved ones.',
    price: 5500,
    priceLabel: '₹5,500/night',
    capacity: 4,
    bedType: '2 Queen Size Beds',
    size: '500 sq ft',
    amenities: [
      'Air Conditioning',
      'Free Wi-Fi',
      '42" Smart TV',
      'Refrigerator',
      'Tea/Coffee Maker',
      'Extra Cot Available',
      'Child-Safe Amenities',
      'Large Bathroom',
      '24-Hour Room Service',
      'Daily Housekeeping',
    ],
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200&h=800&fit=crop',
    ],
    featured: false,
  },
];

// Hotel services and facilities
export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
}

export const services: Service[] = [
  {
    id: '1',
    name: 'Multi-Cuisine Restaurant',
    description: 'Savor delicious local and international cuisines at our in-house restaurant. Our expert chefs prepare fresh, flavorful dishes using the finest ingredients.',
    icon: 'utensils',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=800&fit=crop',
  },
  {
    id: '2',
    name: '24-Hour Room Service',
    description: 'Enjoy meals and refreshments in the comfort of your room at any hour. Our attentive staff is always ready to serve you.',
    icon: 'clock',
    image: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&h=800&fit=crop',
  },
  {
    id: '3',
    name: 'Conference Hall',
    description: 'Host successful meetings and events in our fully-equipped conference hall. Perfect for business conferences, seminars, and corporate gatherings.',
    icon: 'users',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&h=800&fit=crop',
  },
  {
    id: '4',
    name: 'Banquet Hall',
    description: 'Celebrate your special occasions in our elegant banquet hall. Ideal for weddings, receptions, birthday parties, and social events.',
    icon: 'party-popper',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=800&fit=crop',
  },
  {
    id: '5',
    name: 'Travel Desk',
    description: 'Our travel desk assists with local sightseeing, temple visits, and transportation arrangements. Explore Bhadrachalam and nearby attractions with ease.',
    icon: 'map',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=800&fit=crop',
  },
  {
    id: '6',
    name: 'Free Parking',
    description: 'Complimentary parking space is available for all our guests. Secure and convenient parking right at the hotel premises.',
    icon: 'car',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=1200&h=800&fit=crop',
  },
  {
    id: '7',
    name: 'Laundry Service',
    description: 'Professional laundry and dry-cleaning services available. Get your clothes cleaned and pressed quickly and efficiently.',
    icon: 'shirt',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=1200&h=800&fit=crop',
  },
  {
    id: '8',
    name: 'Temple Assistance',
    description: 'Special assistance for pilgrims visiting the famous Sri Rama Temple. We help arrange darshan timings and provide local guidance.',
    icon: 'landmark',
    image: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?w=1200&h=800&fit=crop',
  },
];

// Gallery images
export const galleryImages = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&h=1200&fit=crop',
    alt: 'Hotel VR Grand Exterior',
    category: 'exterior',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&h=1200&fit=crop',
    alt: 'Luxury Hotel Lobby',
    category: 'lobby',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&h=1200&fit=crop',
    alt: 'Deluxe Room Interior',
    category: 'rooms',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1600&h=1200&fit=crop',
    alt: 'Super Deluxe Room',
    category: 'rooms',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=1200&fit=crop',
    alt: 'Restaurant Dining Area',
    category: 'dining',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1600&h=1200&fit=crop',
    alt: 'Conference Hall',
    category: 'events',
  },
  {
    id: '7',
    src: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&h=1200&fit=crop',
    alt: 'Banquet Hall Setup',
    category: 'events',
  },
  {
    id: '8',
    src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1600&h=1200&fit=crop',
    alt: 'Bathroom Amenities',
    category: 'rooms',
  },
  {
    id: '9',
    src: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1600&h=1200&fit=crop',
    alt: 'Hotel Pool Area',
    category: 'exterior',
  },
  {
    id: '10',
    src: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1600&h=1200&fit=crop',
    alt: 'Family Room',
    category: 'rooms',
  },
  {
    id: '11',
    src: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1600&h=1200&fit=crop',
    alt: 'Executive Suite Living Area',
    category: 'rooms',
  },
  {
    id: '12',
    src: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1600&h=1200&fit=crop',
    alt: 'Room Service',
    category: 'services',
  },
];

// Testimonials
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    location: 'Hyderabad',
    rating: 5,
    comment: 'Excellent stay! The rooms are clean and spacious. Staff is very helpful and courteous. The location is perfect for temple visits. Will definitely come back.',
    date: 'November 2024',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    location: 'Vijayawada',
    rating: 5,
    comment: 'Had a wonderful family trip. The food at the restaurant was delicious and the room service was prompt. Kids loved the comfortable beds!',
    date: 'October 2024',
  },
  {
    id: '3',
    name: 'Venkat Rao',
    location: 'Chennai',
    rating: 4,
    comment: 'Good hotel with all necessary amenities. The temple is walking distance. Travel desk helped us plan our entire trip. Recommended for pilgrims.',
    date: 'October 2024',
  },
  {
    id: '4',
    name: 'Sanjay Reddy',
    location: 'Bangalore',
    rating: 5,
    comment: 'Used the conference hall for our company offsite. Excellent facilities and professional staff. The banquet service was top-notch.',
    date: 'September 2024',
  },
];

// About page content
export const aboutContent = {
  title: 'Welcome to HOTEL VR GRAND',
  subtitle: 'Your Home Away From Home in Bhadrachalam',
  mainText: `HOTEL VR GRAND is a premier hospitality destination located in the heart of Bhadrachalam, Telangana. Situated near the famous Sri Rama Temple, our hotel offers the perfect blend of comfort, convenience, and traditional hospitality.

Established with a vision to provide world-class accommodation to pilgrims and tourists, we have been serving guests from across India with warmth and dedication. Our commitment to excellence has made us one of the most preferred hotels in Bhadrachalam.`,
  mission: 'To provide exceptional hospitality experiences that exceed our guests\' expectations while honoring the cultural and spiritual significance of Bhadrachalam.',
  vision: 'To be the most trusted and preferred hotel in Bhadrachalam, known for our outstanding service, comfortable accommodations, and commitment to guest satisfaction.',
  features: [
    {
      title: 'Prime Location',
      description: 'Walking distance from Sri Rama Temple and major attractions',
    },
    {
      title: 'Modern Amenities',
      description: 'Well-equipped rooms with all modern facilities',
    },
    {
      title: 'Warm Hospitality',
      description: 'Traditional Indian hospitality with professional service',
    },
    {
      title: 'Multi-Cuisine Dining',
      description: 'Delicious food options for all tastes',
    },
  ],
};

// Navigation links
export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/rooms', label: 'Rooms' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact' },
];

// Footer quick links
export const footerLinks = {
  quickLinks: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/rooms', label: 'Our Rooms' },
    { href: '/services', label: 'Services' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/booking', label: 'Book Now' },
    { href: '/contact', label: 'Contact' },
  ],
  policies: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/privacy#terms', label: 'Terms & Conditions' },
    { href: '/privacy#cancellation', label: 'Cancellation Policy' },
    { href: '/privacy#refund', label: 'Refund Policy' },
  ],
};
