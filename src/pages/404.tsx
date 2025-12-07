import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { hotelInfo } from '@/lib/hotel-data';

/**
 * Custom 404 Page
 * Displayed when a page is not found
 */
export default function Custom404() {
  return (
    <>
      <Head>
        <title>{`Page Not Found | ${hotelInfo.name}`}</title>
        <meta name="description" content="The page you're looking for doesn't exist." />
      </Head>

      <section className="min-h-screen flex items-center justify-center bg-muted">
        <div className="section-container py-32 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-lg mx-auto"
          >
            {/* 404 Number */}
            <h1 className="text-9xl font-serif font-bold text-hotelPrimary mb-4">404</h1>
            
            {/* Message */}
            <h2 className="font-serif text-2xl md:text-3xl text-hotelSecondary mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-600 mb-8">
              Sorry, the page you're looking for doesn't exist or has been moved. 
              Let's get you back on track.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="btn-primary">
                <Home className="w-5 h-5 mr-2" />
                Go to Homepage
              </Link>
              <button
                onClick={() => window.history.back()}
                className="btn-secondary"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </button>
            </div>

            {/* Quick Links */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-4">Quick Links</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/rooms" className="text-hotelPrimary hover:underline">
                  Our Rooms
                </Link>
                <Link href="/booking" className="text-hotelPrimary hover:underline">
                  Book Now
                </Link>
                <Link href="/contact" className="text-hotelPrimary hover:underline">
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
