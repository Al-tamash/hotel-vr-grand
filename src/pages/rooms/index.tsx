import Head from 'next/head';
import { motion } from 'framer-motion';
import RoomCard from '@/components/RoomCard';
import { hotelInfo, rooms } from '@/lib/hotel-data';

/**
 * Rooms Listing Page
 * Displays all available room types
 */
export default function RoomsPage() {
  return (
    <>
      <Head>
        <title>{`Our Rooms | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Explore our comfortable and well-appointed rooms at ${hotelInfo.name}. From deluxe to executive suites, find the perfect accommodation for your stay in Bhadrachalam.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/rooms" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Our Rooms</h1>
            <p className="text-xl text-gray-300">
              Choose from our selection of comfortable and luxurious rooms designed 
              to make your stay exceptional.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Room Policies */}
      <section className="section-padding bg-muted">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="font-serif text-hotelSecondary text-center mb-8">
              Room Policies
            </h2>
            <div className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
              <div>
                <h4 className="font-semibold text-hotelSecondary mb-2">Check-in / Check-out</h4>
                <p className="text-gray-600">
                  Check-in: 12:00 PM | Check-out: 11:00 AM<br />
                  Early check-in and late check-out available on request (subject to availability).
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-hotelSecondary mb-2">Cancellation Policy</h4>
                <p className="text-gray-600">
                  Free cancellation up to 24 hours before check-in. 
                  Cancellations made within 24 hours may be charged the first night's stay.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-hotelSecondary mb-2">Payment</h4>
                <p className="text-gray-600">
                  We accept all major credit cards, debit cards, UPI, and cash payments. 
                  Payment is required at check-in.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-hotelSecondary mb-2">Extra Bed Policy</h4>
                <p className="text-gray-600">
                  Extra beds are available on request at an additional charge. 
                  Children under 5 years stay free with existing bedding.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
