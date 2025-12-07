'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials, Testimonial } from '@/lib/hotel-data';

/**
 * Testimonials Component
 * Displays customer reviews with star ratings
 */
export default function Testimonials() {
  return (
    <section className="section-padding bg-muted">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-hotelSecondary mb-4">
            What Our Guests Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Read reviews from travelers who have experienced our hospitality
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow relative"
    >
      {/* Quote Icon */}
      <div className="absolute -top-3 -left-3 w-10 h-10 bg-hotelPrimary rounded-full flex items-center justify-center">
        <Quote className="w-5 h-5 text-white" />
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? 'text-hotelPrimary fill-hotelPrimary'
                : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* Comment */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-4">
        "{testimonial.comment}"
      </p>

      {/* Author */}
      <div className="border-t pt-4">
        <p className="font-medium text-hotelSecondary">{testimonial.name}</p>
        <p className="text-sm text-gray-500">
          {testimonial.location} • {testimonial.date}
        </p>
      </div>
    </motion.article>
  );
}

/**
 * TestimonialsCompact Component
 * Smaller version for use in other sections
 */
export function TestimonialsCompact() {
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {featuredTestimonials.map((testimonial, index) => (
        <TestimonialCard
          key={testimonial.id}
          testimonial={testimonial}
          index={index}
        />
      ))}
    </div>
  );
}
