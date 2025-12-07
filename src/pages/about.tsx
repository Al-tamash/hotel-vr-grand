import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, MapPin, Clock } from 'lucide-react';
import { hotelInfo, aboutContent } from '@/lib/hotel-data';

/**
 * About Page
 * Hotel history, mission, vision, and team information
 */
export default function AboutPage() {
  return (
    <>
      <Head>
        <title>{`About Us | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`Learn about ${hotelInfo.name} - your premier accommodation in Bhadrachalam, Telangana. ${aboutContent.mission}`}
        />
        <link rel="canonical" href="https://hotelvrgrand.com/about" />
      </Head>

      {/* Page Header */}
      <section className="relative pt-32 pb-20 bg-hotelSecondary">
        <div className="section-container relative z-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-serif mb-4">{aboutContent.title}</h1>
            <p className="text-xl text-gray-300">{aboutContent.subtitle}</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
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
              <h2 className="font-serif text-hotelSecondary">Our Story</h2>
              {aboutContent.mainText.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-gray-600 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-muted">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="w-14 h-14 bg-hotelPrimary/10 rounded-full flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-hotelPrimary" />
              </div>
              <h3 className="font-serif text-2xl text-hotelSecondary mb-4">Our Mission</h3>
              <p className="text-gray-600">{aboutContent.mission}</p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg"
            >
              <div className="w-14 h-14 bg-hotelPrimary/10 rounded-full flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-hotelPrimary" />
              </div>
              <h3 className="font-serif text-2xl text-hotelSecondary mb-4">Our Vision</h3>
              <p className="text-gray-600">{aboutContent.vision}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-hotelSecondary">Why Choose Us</h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Experience the difference that sets us apart from other hotels in the region.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutContent.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-hotelPrimary rounded-full flex items-center justify-center">
                  {index === 0 && <MapPin className="w-8 h-8 text-white" />}
                  {index === 1 && <Award className="w-8 h-8 text-white" />}
                  {index === 2 && <Users className="w-8 h-8 text-white" />}
                  {index === 3 && <Clock className="w-8 h-8 text-white" />}
                </div>
                <h4 className="font-serif text-xl text-hotelSecondary mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-hotelSecondary">
        <div className="section-container text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-white"
          >
            <h2 className="font-serif mb-6">Ready to Experience Our Hospitality?</h2>
            <p className="text-gray-300 mb-8">
              Book your stay with us and discover why guests choose {hotelInfo.name} 
              for their visit to Bhadrachalam.
            </p>
            <Link href="/booking" className="btn-primary text-lg px-8 py-4">
              Book Your Stay
              <ArrowRight className="inline ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
