import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Utensils, Clock, Users, PartyPopper, Map, Car, Shirt, Landmark } from 'lucide-react';
import { hotelInfo, services } from '@/lib/hotel-data';

// Icon mapping for services
const iconMap: { [key: string]: React.ReactNode } = {
  utensils: <Utensils className="w-8 h-8" />,
  clock: <Clock className="w-8 h-8" />,
  users: <Users className="w-8 h-8" />,
  'party-popper': <PartyPopper className="w-8 h-8" />,
  map: <Map className="w-8 h-8" />,
  car: <Car className="w-8 h-8" />,
  shirt: <Shirt className="w-8 h-8" />,
  landmark: <Landmark className="w-8 h-8" />,
};

/**
 * Services Page
 * Lists all hotel services and facilities
 */
export default function ServicesPage() {
  return (
    <>
      <Head>
        <title>{`Services & Facilities | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Discover the services and facilities at ${hotelInfo.name}. Multi-cuisine restaurant, 24-hour room service, conference hall, banquet facilities, and more in Bhadrachalam.`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/services" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">Services & Facilities</h1>
            <p className="text-xl text-gray-300">
              We offer a comprehensive range of services to ensure your comfort 
              and convenience during your stay.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow flex flex-col md:flex-row"
              >
                {/* Image */}
                <div className="relative w-full md:w-2/5 h-48 md:h-auto flex-shrink-0">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-center">
                  <div className="w-14 h-14 bg-hotelPrimary/10 rounded-full flex items-center justify-center mb-4 text-hotelPrimary">
                    {iconMap[service.icon] || <Utensils className="w-8 h-8" />}
                  </div>
                  <h3 className="font-serif text-xl text-hotelSecondary mb-3">
                    {service.name}
                  </h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="section-padding bg-muted">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-hotelSecondary mb-6">
                Special Arrangements
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  <strong>Events & Celebrations:</strong> Our banquet hall can accommodate 
                  weddings, receptions, and corporate events. Contact us for customized 
                  packages and catering options.
                </p>
                <p>
                  <strong>Business Meetings:</strong> Our fully-equipped conference hall 
                  is perfect for corporate meetings, seminars, and presentations. 
                  Audio-visual equipment and refreshments available.
                </p>
                <p>
                  <strong>Pilgrimage Assistance:</strong> We specialize in helping devotees 
                  plan their visit to Sri Rama Temple. Our team can arrange special 
                  darshan, puja services, and guided tours.
                </p>
                <p>
                  <strong>Group Bookings:</strong> Special rates available for group 
                  bookings of 10+ rooms. Contact us directly for customized quotes.
                </p>
              </div>
              <div className="mt-8">
                <Link href="/contact" className="btn-primary">
                  Contact Us for Details
                  <ArrowRight className="inline ml-2 w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&h=800&fit=crop"
                alt="Banquet Hall Setup"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-hotelSecondary">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-white"
          >
            <h2 className="font-serif mb-6">Need More Information?</h2>
            <p className="text-gray-300 mb-8">
              Our team is available 24/7 to assist you with any queries or special requests.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${hotelInfo.phone}`}
                className="btn-primary text-lg px-8 py-4"
              >
                Call {hotelInfo.phone}
              </a>
              <a
                href={hotelInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary border-white text-white hover:bg-white hover:text-hotelSecondary text-lg px-8 py-4"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
