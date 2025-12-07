'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Maximize, Wifi, Coffee, ArrowRight } from 'lucide-react';
import { Room } from '@/lib/hotel-data';
import { cn } from '@/lib/utils';

interface RoomCardProps {
  room: Room;
  index?: number;
}

/**
 * RoomCard Component
 * Displays room information with hover animation and CTA
 */
export default function RoomCard({ room, index = 0 }: RoomCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="card group"
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <Image
          src={room.images[0]}
          alt={room.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Price Badge */}
        <div className="absolute top-4 right-4 bg-hotelPrimary text-white px-4 py-2 rounded-lg font-semibold">
          {room.priceLabel}
        </div>
        {/* Featured Badge */}
        {room.featured && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-hotelSecondary px-3 py-1 rounded-full text-sm font-medium">
            Featured
          </div>
        )}
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        {/* Room Name */}
        <h3 className="font-serif text-2xl font-semibold text-hotelSecondary group-hover:text-hotelPrimary transition-colors">
          {room.name}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm line-clamp-2">
          {room.shortDescription}
        </p>

        {/* Quick Features */}
        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            <span>{room.capacity} Guests</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-4 h-4" />
            <span>{room.size}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-4 h-4" />
            <span>Free WiFi</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Coffee className="w-4 h-4" />
            <span>Room Service</span>
          </div>
        </div>

        {/* Bed Type */}
        <p className="text-sm text-gray-500">
          <span className="font-medium">Bed:</span> {room.bedType}
        </p>

        {/* CTA Buttons */}
        <div className="flex gap-3 pt-2">
          <Link
            href={`/rooms/${room.slug}`}
            className="flex-1 text-center py-3 border-2 border-hotelPrimary text-hotelPrimary rounded-lg font-medium hover:bg-hotelPrimary hover:text-white transition-colors"
          >
            View Details
          </Link>
          <Link
            href={`/booking?room=${room.slug}`}
            className="flex-1 text-center py-3 bg-hotelPrimary text-white rounded-lg font-medium hover:bg-opacity-90 transition-colors group/btn"
          >
            Book Now
            <ArrowRight className="inline-block ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * RoomCardSkeleton Component
 * Loading state for RoomCard
 */
export function RoomCardSkeleton() {
  return (
    <div className="card animate-pulse">
      <div className="h-64 bg-gray-200" />
      <div className="p-6 space-y-4">
        <div className="h-7 bg-gray-200 rounded w-2/3" />
        <div className="h-4 bg-gray-200 rounded w-full" />
        <div className="h-4 bg-gray-200 rounded w-3/4" />
        <div className="flex gap-4">
          <div className="h-5 bg-gray-200 rounded w-20" />
          <div className="h-5 bg-gray-200 rounded w-20" />
        </div>
        <div className="flex gap-3 pt-2">
          <div className="flex-1 h-12 bg-gray-200 rounded-lg" />
          <div className="flex-1 h-12 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
