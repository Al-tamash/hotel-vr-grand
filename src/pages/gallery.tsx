import Head from 'next/head';
import { motion } from 'framer-motion';
import Gallery from '@/components/Gallery';
import StreetViewEmbed from '@/components/StreetViewEmbed';
import { hotelInfo, galleryImages } from '@/lib/hotel-data';

/**
 * Gallery Page
 * Photo gallery with category filtering and lightbox
 */
export default function GalleryPage() {
  const categories = ['all', 'exterior', 'lobby', 'rooms', 'dining', 'events', 'services'];

  return (
    <>
      <Head>
        <title>{`Photo Gallery | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`View photos of ${hotelInfo.name} - our rooms, facilities, restaurant, and more. Premium hotel accommodation in Bhadrachalam, Telangana.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/gallery" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Photo Gallery</h1>
            <p className="text-xl text-gray-300">
              Take a virtual tour of our property. Browse through photos of our 
              rooms, facilities, and beautiful surroundings.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding">
        <div className="section-container">
          <Gallery images={galleryImages} categories={categories} />
        </div>
      </section>

      {/* Virtual Tour Section */}
      <section className="section-padding bg-muted">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-hotelSecondary text-3xl mb-4">360° Virtual Tour</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the surroundings of {hotelInfo.name}. Located right next to the Sri Rama Temple, 
              experience the convenience of our prime location.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <StreetViewEmbed />
          </motion.div>
        </div>
      </section>

      {/* Note */}
      <section className="pb-16">
        <div className="section-container">
          <div className="bg-muted rounded-2xl p-8 text-center">
            <p className="text-gray-600">
              Want to see more? Follow us on{' '}
              <a
                href={hotelInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-hotelPrimary font-medium hover:underline"
              >
                Instagram
              </a>{' '}
              for the latest updates and guest photos.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
