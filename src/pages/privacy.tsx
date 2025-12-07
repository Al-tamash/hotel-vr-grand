import Head from 'next/head';
import { motion } from 'framer-motion';
import { hotelInfo } from '@/lib/hotel-data';

/**
 * Privacy & Policies Page
 * Contains Privacy Policy, Terms of Service, Cancellation, and Refund policies
 */
export default function PrivacyPage() {
  return (
    <>
      <Head>
        <title>{`Privacy & Policies | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Privacy policy, terms and conditions, cancellation and refund policies for ${hotelInfo.name}.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/privacy" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-16 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Privacy & Policies</h1>
            <p className="text-xl text-gray-300">
              Please read our policies carefully before making a reservation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Policies Content */}
      <section className="section-padding">
        <div className="section-container">
          <div className="max-w-4xl mx-auto prose prose-lg">
            {/* Privacy Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              id="privacy"
              className="mb-16"
            >
              <h2 className="font-serif text-hotelSecondary">Privacy Policy</h2>
              <p className="text-gray-600">
                <strong>Last updated:</strong> December 2024
              </p>
              
              <h3 className="text-hotelSecondary">Information We Collect</h3>
              <p className="text-gray-600">
                When you make a reservation or inquiry, we collect personal information 
                including your name, email address, phone number, and payment details. 
                This information is necessary to process your booking and provide our services.
              </p>

              <h3 className="text-hotelSecondary">How We Use Your Information</h3>
              <ul className="text-gray-600">
                <li>To process and confirm your reservations</li>
                <li>To communicate with you about your stay</li>
                <li>To improve our services and guest experience</li>
                <li>To send promotional offers (with your consent)</li>
              </ul>

              <h3 className="text-hotelSecondary">Data Security</h3>
              <p className="text-gray-600">
                We implement appropriate security measures to protect your personal 
                information. Your data is stored securely and is only accessed by 
                authorized personnel.
              </p>

              <h3 className="text-hotelSecondary">Contact Us</h3>
              <p className="text-gray-600">
                For any privacy-related concerns, please contact us at{' '}
                <a href={`mailto:${hotelInfo.email}`} className="text-hotelPrimary hover:underline">
                  {hotelInfo.email}
                </a>
              </p>
            </motion.div>

            {/* Terms of Service */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              id="terms"
              className="mb-16"
            >
              <h2 className="font-serif text-hotelSecondary">Terms & Conditions</h2>
              
              <h3 className="text-hotelSecondary">Reservations</h3>
              <p className="text-gray-600">
                All reservations are subject to availability and confirmation. 
                A valid government-issued ID is required at check-in for all guests.
              </p>

              <h3 className="text-hotelSecondary">Check-in / Check-out</h3>
              <ul className="text-gray-600">
                <li>Standard check-in time: 12:00 PM</li>
                <li>Standard check-out time: 11:00 AM</li>
                <li>Early check-in and late check-out are subject to availability and may incur additional charges</li>
              </ul>

              <h3 className="text-hotelSecondary">Guest Conduct</h3>
              <p className="text-gray-600">
                Guests are expected to conduct themselves in a respectful manner. 
                The hotel reserves the right to refuse service or evict guests who 
                violate hotel policies or disturb other guests.
              </p>

              <h3 className="text-hotelSecondary">Damages</h3>
              <p className="text-gray-600">
                Guests will be held responsible for any damage caused to hotel 
                property during their stay. Charges for damages will be added to 
                the final bill.
              </p>
            </motion.div>

            {/* Cancellation Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              id="cancellation"
              className="mb-16"
            >
              <h2 className="font-serif text-hotelSecondary">Cancellation Policy</h2>
              
              <h3 className="text-hotelSecondary">Free Cancellation</h3>
              <p className="text-gray-600">
                Cancellations made more than 24 hours before the check-in date 
                will receive a full refund.
              </p>

              <h3 className="text-hotelSecondary">Late Cancellation</h3>
              <p className="text-gray-600">
                Cancellations made within 24 hours of check-in may be charged 
                the equivalent of one night's stay.
              </p>

              <h3 className="text-hotelSecondary">No-Show</h3>
              <p className="text-gray-600">
                If you do not arrive on your check-in date without prior notice, 
                you will be charged for the first night and the remaining reservation 
                may be cancelled.
              </p>

              <h3 className="text-hotelSecondary">How to Cancel</h3>
              <p className="text-gray-600">
                To cancel your reservation, please contact us at{' '}
                <a href={`tel:${hotelInfo.phone}`} className="text-hotelPrimary hover:underline">
                  {hotelInfo.phone}
                </a>{' '}
                or email{' '}
                <a href={`mailto:${hotelInfo.email}`} className="text-hotelPrimary hover:underline">
                  {hotelInfo.email}
                </a>
              </p>
            </motion.div>

            {/* Refund Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              id="refund"
              className="mb-16"
            >
              <h2 className="font-serif text-hotelSecondary">Refund Policy</h2>
              
              <h3 className="text-hotelSecondary">Eligible Refunds</h3>
              <p className="text-gray-600">
                Refunds are processed for eligible cancellations as per our 
                cancellation policy. Refunds will be credited back to the 
                original payment method.
              </p>

              <h3 className="text-hotelSecondary">Processing Time</h3>
              <p className="text-gray-600">
                Refunds are typically processed within 7-10 business days. 
                The actual credit to your account may take additional time 
                depending on your bank or credit card company.
              </p>

              <h3 className="text-hotelSecondary">Non-Refundable Items</h3>
              <ul className="text-gray-600">
                <li>Special promotional rates marked as non-refundable</li>
                <li>Services already rendered (restaurant, spa, etc.)</li>
                <li>Penalty charges for late cancellation or no-show</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
