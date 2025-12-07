import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Utensils, Car, Wifi, Clock, MapPin, Users, Phone, Mail } from 'lucide-react';
import Hero from '@/components/Hero';
import RoomCard from '@/components/RoomCard';
import Testimonials from '@/components/Testimonials';
import StreetViewEmbed from '@/components/StreetViewEmbed';
import { hotelInfo, rooms, services } from '@/lib/hotel-data';

/**
 * Home Page
 * Main landing page with hero, featured rooms, services, and testimonials
 */
export default function Home() {
  const featuredRooms = rooms.filter((room) => room.featured);
  const featuredServices = services.slice(0, 4);

  // JSON-LD structured data for Local Business / Hotel
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Hotel',
    name: hotelInfo.name,
    description: `${hotelInfo.name} - ${hotelInfo.tagline}. Premium hotel accommodation in ${hotelInfo.address.city}, ${hotelInfo.address.state}.`,
    url: 'https://hotelvrgrand.com',
    telephone: hotelInfo.phone,
    email: hotelInfo.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: hotelInfo.address.street,
      addressLocality: hotelInfo.address.city,
      addressRegion: hotelInfo.address.state,
      postalCode: hotelInfo.address.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '17.6682',
      longitude: '80.8859',
    },
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200',
    priceRange: '₹₹',
    starRating: {
      '@type': 'Rating',
      ratingValue: '4',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'Free WiFi' },
      { '@type': 'LocationFeatureSpecification', name: 'Restaurant' },
      { '@type': 'LocationFeatureSpecification', name: 'Room Service' },
      { '@type': 'LocationFeatureSpecification', name: 'Free Parking' },
    ],
  };

  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>{`${hotelInfo.name} | Premium Hotel in Bhadrachalam, Telangana`}</title>
        <meta
          name="description"
          content={`${hotelInfo.name} - Experience luxury accommodation near Sri Rama Temple in Bhadrachalam, Telangana. Book now: ${hotelInfo.phone}`}
        />
        <meta name="keywords" content="hotel bhadrachalam, hotel near rama temple, accommodation telangana, HOTEL VR GRAND, pilgrimage stay" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hotelvrgrand.com/" />
        <meta property="og:title" content={`${hotelInfo.name} | Premium Hotel in Bhadrachalam`} />
        <meta
          property="og:description"
          content={`Experience luxury and comfort at ${hotelInfo.name}. Located near Sri Rama Temple in Bhadrachalam.`}
        />
        <meta property="og:image" content="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://hotelvrgrand.com/" />
        <meta name="twitter:title" content={`${hotelInfo.name} | Premium Hotel in Bhadrachalam`} />
        <meta
          name="twitter:description"
          content={`Experience luxury and comfort at ${hotelInfo.name}. Located near Sri Rama Temple in Bhadrachalam.`}
        />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200" />
        
        {/* Canonical */}
        <link rel="canonical" href="https://hotelvrgrand.com/" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      {/* Hero Section */}
      <Hero />

      {/* Features Strip */}
      <section className="bg-hotelSecondary py-8" aria-label="Key features">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white text-center">
            <div className="flex flex-col items-center gap-2">
              <MapPin className="w-8 h-8 text-hotelPrimary" />
              <span className="text-sm">Near Temple</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Wifi className="w-8 h-8 text-hotelPrimary" />
              <span className="text-sm">Free WiFi</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Utensils className="w-8 h-8 text-hotelPrimary" />
              <span className="text-sm">Restaurant</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Car className="w-8 h-8 text-hotelPrimary" />
              <span className="text-sm">Free Parking</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding" aria-labelledby="about-heading">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&h=800&fit=crop"
                alt="Hotel VR Grand Lobby"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-hotelPrimary font-medium">Welcome to {hotelInfo.name}</span>
              <h2 id="about-heading" className="font-serif text-hotelSecondary">
                Your Home Away From Home
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Located in the heart of Bhadrachalam, just steps away from the famous 
                Sri Rama Temple, {hotelInfo.name} offers the perfect blend of comfort, 
                convenience, and traditional hospitality.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you're here for pilgrimage, business, or leisure, our dedicated 
                team ensures your stay is memorable with modern amenities and warm service.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link href="/about" className="btn-primary">
                  Learn More
                  <ArrowRight className="inline ml-2 w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Rooms Section */}
      <section className="section-padding bg-muted" aria-labelledby="rooms-heading">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-hotelPrimary font-medium">Our Accommodations</span>
            <h2 id="rooms-heading" className="font-serif text-hotelSecondary mt-2">
              Featured Rooms
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Choose from our selection of comfortable and well-appointed rooms 
              designed to make your stay exceptional.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredRooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/rooms" className="btn-secondary">
              View All Rooms
              <ArrowRight className="inline ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="section-padding" aria-labelledby="services-heading">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-hotelPrimary font-medium">Our Services</span>
            <h2 id="services-heading" className="font-serif text-hotelSecondary mt-2">
              Hotel Facilities
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              We offer a range of services and facilities to ensure your comfort 
              and convenience during your stay.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredServices.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-semibold text-hotelSecondary mb-2">
                    {service.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {service.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services" className="btn-secondary">
              View All Services
              <ArrowRight className="inline ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1920&h=600&fit=crop"
            alt="Luxury hotel room"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-hotelSecondary/80" />
        </div>
        <div className="section-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-white max-w-3xl mx-auto"
          >
            <h2 className="font-serif mb-6">Ready to Experience Luxury?</h2>
            <p className="text-gray-200 text-lg mb-8">
              Book your stay at {hotelInfo.name} today and enjoy premium amenities, 
              exceptional service, and the perfect location near Sri Rama Temple.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking" className="btn-primary text-lg px-8 py-4">
                Book Now
                <ArrowRight className="inline ml-2 w-5 h-5" />
              </Link>
              <a
                href={`tel:${hotelInfo.phone}`}
                className="btn-secondary border-white text-white hover:bg-white hover:text-hotelSecondary text-lg px-8 py-4"
              >
                Call {hotelInfo.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Virtual Tour & Gallery Section */}
      <section className="section-padding bg-white" aria-labelledby="tour-heading">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <span className="text-hotelPrimary font-medium">Location & Views</span>
              <h2 id="tour-heading" className="font-serif text-hotelSecondary">
                Experience Our Prime Location
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Take a virtual walk around {hotelInfo.name}. We are perfectly situated 
                to give you easy access to the temple while providing a serene atmosphere 
                for your stay.
              </p>
              <div className="pt-4">
                <Link href="/gallery" className="btn-secondary">
                  View Full Gallery
                  <ArrowRight className="inline ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Street View Embed */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <StreetViewEmbed />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* Contact CTA Section */}
      <section className="section-padding bg-white" aria-labelledby="contact-heading">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-hotelPrimary font-medium">Get in Touch</span>
            <h2 id="contact-heading" className="font-serif text-hotelSecondary mt-2">
              We'd Love to Hear From You
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Have questions or need assistance with your booking? Our team is here to help you 24/7.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Phone Card */}
            <motion.a
              href={`tel:${hotelInfo.phone}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-muted rounded-2xl p-8 text-center hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors duration-300">
                <Phone className="w-8 h-8 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-hotelSecondary mb-2 group-hover:text-hotelPrimary transition-colors">Phone</h3>
              <p className="text-gray-600 font-medium">{hotelInfo.phone}</p>
              <span className="text-sm text-gray-500 mt-2 block">Available 24/7</span>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href={`mailto:${hotelInfo.email}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-muted rounded-2xl p-8 text-center hover:shadow-xl transition-shadow group cursor-pointer"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors duration-300">
                <Mail className="w-8 h-8 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-hotelSecondary mb-2 group-hover:text-hotelPrimary transition-colors">Email</h3>
              <p className="text-gray-600 font-medium">{hotelInfo.email}</p>
              <span className="text-sm text-gray-500 mt-2 block">For Inquiries</span>
            </motion.a>

            {/* Location Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-muted rounded-2xl p-8 text-center hover:shadow-xl transition-shadow group"
            >
              <div className="w-16 h-16 mx-auto mb-6 bg-white rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors duration-300">
                <MapPin className="w-8 h-8 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-serif text-xl text-hotelSecondary mb-2 group-hover:text-hotelPrimary transition-colors">Location</h3>
              <p className="text-gray-600 font-medium">{hotelInfo.address.city}, {hotelInfo.address.state}</p>
              <span className="text-sm text-gray-500 mt-2 block">Near Sri Rama Temple</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/contact" className="btn-primary px-8 py-3">
              Send us a Message
              <ArrowRight className="inline ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
