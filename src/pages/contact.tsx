import Head from 'next/head';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import MapEmbed from '@/components/MapEmbed';
import { hotelInfo } from '@/lib/hotel-data';

/**
 * Contact Page
 * Contact form, hotel info, and Google Maps embed
 */
export default function ContactPage() {
  return (
    <>
      <Head>
        <title>{`Contact Us | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Contact ${hotelInfo.name} at ${hotelInfo.phone}. Located at ${hotelInfo.address.full}. Get directions, send inquiries, or make reservations.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/contact" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Contact Us</h1>
            <p className="text-xl text-gray-300">
              We'd love to hear from you. Reach out for reservations, inquiries, 
              or any assistance you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 -mt-8">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Phone */}
            <motion.a
              href={`tel:${hotelInfo.phone}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-hotelPrimary/10 rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors">
                <Phone className="w-7 h-7 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-hotelSecondary mb-1">Phone</h3>
              <p className="text-gray-600">{hotelInfo.phone}</p>
            </motion.a>

            {/* Email */}
            <motion.a
              href={`mailto:${hotelInfo.email}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-hotelPrimary/10 rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors">
                <Mail className="w-7 h-7 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-hotelSecondary mb-1">Email</h3>
              <p className="text-gray-600">{hotelInfo.email}</p>
            </motion.a>

            {/* Address */}
            <motion.a
              href={hotelInfo.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center group"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-hotelPrimary/10 rounded-full flex items-center justify-center group-hover:bg-hotelPrimary transition-colors">
                <MapPin className="w-7 h-7 text-hotelPrimary group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-semibold text-hotelSecondary mb-1">Address</h3>
              <p className="text-gray-600 text-sm">{hotelInfo.address.city}, {hotelInfo.address.state}</p>
            </motion.a>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl p-6 shadow-lg text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 bg-hotelPrimary/10 rounded-full flex items-center justify-center">
                <Clock className="w-7 h-7 text-hotelPrimary" />
              </div>
              <h3 className="font-semibold text-hotelSecondary mb-1">Reception</h3>
              <p className="text-gray-600">24 Hours Open</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactForm />

            {/* Info & Map */}
            <div className="space-y-8">
              {/* Full Address */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-muted rounded-2xl p-6"
              >
                <h3 className="font-serif text-xl text-hotelSecondary mb-4">
                  Our Location
                </h3>
                <p className="text-gray-600 mb-4">
                  {hotelInfo.address.street}<br />
                  {hotelInfo.address.city}, {hotelInfo.address.state}<br />
                  {hotelInfo.address.pincode}, {hotelInfo.address.country}
                </p>
                <a
                  href={hotelInfo.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-hotelPrimary font-medium hover:underline"
                >
                  Get Directions on Google Maps →
                </a>
              </motion.div>

              {/* Map Embed */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <MapEmbed />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="py-16 bg-hotelSecondary">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-white"
          >
            <h2 className="font-serif mb-4">Prefer WhatsApp?</h2>
            <p className="text-gray-300 mb-6">
              Send us a message on WhatsApp for quick responses and instant bookings.
            </p>
            <a
              href={hotelInfo.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
