import { GetStaticPaths, GetStaticProps } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Users, Maximize, Bed, Check } from 'lucide-react';
import { hotelInfo, rooms, Room } from '@/lib/hotel-data';

interface RoomDetailPageProps {
  room: Room;
}

/**
 * Individual Room Detail Page
 * Dynamic route for each room type
 */
export default function RoomDetailPage({ room }: RoomDetailPageProps) {
  if (!room) {
    return null;
  }

  return (
    <>
      <Head>
        <title>{`${room.name} | ${hotelInfo.name}`}</title>
        <meta
          name="description"
          content={`${room.name} at ${hotelInfo.name} - ${room.shortDescription}. ${room.priceLabel}. Book now!`}
        />
        <link rel="canonical" href={`https://hotelvrgrand.com/rooms/${room.slug}`} />
      </Head>

      {/* Back Navigation */}
      <div className="pt-24 pb-4 bg-white border-b">
        <div className="section-container">
          <Link
            href="/rooms"
            className="inline-flex items-center text-hotelSecondary hover:text-hotelPrimary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to All Rooms
          </Link>
        </div>
      </div>

      {/* Room Content */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src={room.images[0]}
                  alt={room.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Thumbnail Grid */}
              <div className="grid grid-cols-3 gap-4">
                {room.images.slice(1).map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-[4/3] rounded-lg overflow-hidden"
                  >
                    <Image
                      src={image}
                      alt={`${room.name} view ${index + 2}`}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-300"
                      sizes="(max-width: 1024px) 33vw, 16vw"
                    />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Title & Price */}
              <div>
                <h1 className="font-serif text-hotelSecondary">{room.name}</h1>
                <p className="text-3xl font-bold text-hotelPrimary mt-2">
                  {room.priceLabel}
                </p>
              </div>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-6 py-4 border-y border-gray-200">
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-5 h-5 text-hotelPrimary" />
                  <span>{room.capacity} Guests</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Maximize className="w-5 h-5 text-hotelPrimary" />
                  <span>{room.size}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Bed className="w-5 h-5 text-hotelPrimary" />
                  <span>{room.bedType}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-serif text-xl text-hotelSecondary mb-3">
                  About This Room
                </h3>
                <p className="text-gray-600 leading-relaxed">{room.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-serif text-xl text-hotelSecondary mb-4">
                  Room Amenities
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {room.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-600 text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href={`/booking?room=${room.slug}`}
                  className="btn-primary flex-1 text-center text-lg py-4"
                >
                  Book This Room
                  <ArrowRight className="inline ml-2 w-5 h-5" />
                </Link>
                <a
                  href={`tel:${hotelInfo.phone}`}
                  className="btn-secondary flex-1 text-center text-lg py-4"
                >
                  Call to Book
                </a>
              </div>

              {/* Quick Contact */}
              <div className="bg-muted rounded-xl p-6">
                <p className="text-sm text-gray-600 mb-2">
                  Need help with your booking?
                </p>
                <a
                  href={hotelInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-hotelPrimary font-medium hover:underline"
                >
                  Chat with us on WhatsApp →
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = rooms.map((room) => ({
    params: { slug: room.slug },
  }));

  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<RoomDetailPageProps> = async ({ params }) => {
  const room = rooms.find((r) => r.slug === params?.slug);

  if (!room) {
    return { notFound: true };
  }

  return {
    props: { room },
  };
};
