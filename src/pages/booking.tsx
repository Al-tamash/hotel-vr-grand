import Head from 'next/head';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import { hotelInfo } from '@/lib/hotel-data';

/**
 * Booking Page
 * Full booking form with sidebar information
 */
export default function BookingPage() {
  return (
    <>
      <Head>
        <title>{`Book Your Stay | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Book your stay at ${hotelInfo.name}, Bhadrachalam. Easy online booking for rooms near Sri Rama Temple. Call ${hotelInfo.phone} for reservations.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/booking" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Book Your Stay</h1>
            <p className="text-xl text-gray-300">
              Reserve your room at {hotelInfo.name}. Fill out the form below and 
              we'll confirm your booking shortly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Content */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <BookingForm />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contact Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="font-serif text-xl text-hotelSecondary mb-4">
                  Need Assistance?
                </h3>
                <div className="space-y-4">
                  <a
                    href={`tel:${hotelInfo.phone}`}
                    className="flex items-center gap-3 text-gray-600 hover:text-hotelPrimary transition-colors"
                  >
                    <div className="w-10 h-10 bg-hotelPrimary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-hotelPrimary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Call us</p>
                      <p className="font-medium">{hotelInfo.phone}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${hotelInfo.email}`}
                    className="flex items-center gap-3 text-gray-600 hover:text-hotelPrimary transition-colors"
                  >
                    <div className="w-10 h-10 bg-hotelPrimary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-hotelPrimary" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Email us</p>
                      <p className="font-medium">{hotelInfo.email}</p>
                    </div>
                  </a>
                </div>
              </motion.div>

              {/* Check-in Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-hotelSecondary text-white rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-hotelPrimary" />
                  <h3 className="font-serif text-xl">Check-in Times</h3>
                </div>
                <div className="space-y-2 text-gray-300">
                  <p><strong>Check-in:</strong> 12:00 PM</p>
                  <p><strong>Check-out:</strong> 11:00 AM</p>
                  <p className="text-sm mt-4">
                    Early check-in and late check-out available on request.
                  </p>
                </div>
              </motion.div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="relative h-48 rounded-2xl overflow-hidden"
              >
                <Image
                  src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&h=400&fit=crop"
                  alt="Hotel Room"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
