'use client';

import { useState } from 'react';
import { useRouter } from 'next/router';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Calendar, User, Mail, Phone, MessageSquare, Loader2 } from 'lucide-react';
import { bookingSchema, BookingFormData } from '@/lib/validators';
import { rooms } from '@/lib/hotel-data';
import { getTodayDate, getTomorrowDate } from '@/utils/format';
import { SuccessModal } from './Modal';

/**
 * BookingForm Component
 * Comprehensive booking form with validation
 */
export default function BookingForm() {
  const router = useRouter();
  const { room: preselectedRoom } = router.query;
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      checkIn: getTodayDate(),
      checkOut: getTomorrowDate(),
      roomType: (preselectedRoom as string) || '',
      guests: 2,
      specialRequests: '',
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Booking failed');
      }

      setShowSuccess(true);
      reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white rounded-2xl shadow-xl p-6 md:p-8 space-y-6"
      >
        <h3 className="font-serif text-2xl font-semibold text-hotelSecondary mb-6">
          Book Your Stay
        </h3>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="input-label">
              <User className="inline w-4 h-4 mr-2" />
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className="input-field"
              placeholder="John Doe"
              aria-invalid={errors.name ? 'true' : 'false'}
            />
            {errors.name && (
              <p className="error-message" role="alert">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="input-label">
              <Mail className="inline w-4 h-4 mr-2" />
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="input-field"
              placeholder="john@example.com"
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && (
              <p className="error-message" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        {/* Phone & Guests Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Phone */}
          <div>
            <label htmlFor="phone" className="input-label">
              <Phone className="inline w-4 h-4 mr-2" />
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              {...register('phone')}
              className="input-field"
              placeholder="+91 98765 43210"
              aria-invalid={errors.phone ? 'true' : 'false'}
            />
            {errors.phone && (
              <p className="error-message" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Guests */}
          <div>
            <label htmlFor="guests" className="input-label">
              <User className="inline w-4 h-4 mr-2" />
              Number of Guests *
            </label>
            <select
              id="guests"
              {...register('guests', { valueAsNumber: true })}
              className="input-field"
              aria-invalid={errors.guests ? 'true' : 'false'}
            >
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
            {errors.guests && (
              <p className="error-message" role="alert">
                {errors.guests.message}
              </p>
            )}
          </div>
        </div>

        {/* Check-in & Check-out Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Check-in */}
          <div>
            <label htmlFor="checkIn" className="input-label">
              <Calendar className="inline w-4 h-4 mr-2" />
              Check-in Date *
            </label>
            <input
              id="checkIn"
              type="date"
              {...register('checkIn')}
              min={getTodayDate()}
              className="input-field"
              aria-invalid={errors.checkIn ? 'true' : 'false'}
            />
            {errors.checkIn && (
              <p className="error-message" role="alert">
                {errors.checkIn.message}
              </p>
            )}
          </div>

          {/* Check-out */}
          <div>
            <label htmlFor="checkOut" className="input-label">
              <Calendar className="inline w-4 h-4 mr-2" />
              Check-out Date *
            </label>
            <input
              id="checkOut"
              type="date"
              {...register('checkOut')}
              min={getTomorrowDate()}
              className="input-field"
              aria-invalid={errors.checkOut ? 'true' : 'false'}
            />
            {errors.checkOut && (
              <p className="error-message" role="alert">
                {errors.checkOut.message}
              </p>
            )}
          </div>
        </div>

        {/* Room Type */}
        <div>
          <label htmlFor="roomType" className="input-label">
            Room Type *
          </label>
          <select
            id="roomType"
            {...register('roomType')}
            className="input-field"
            aria-invalid={errors.roomType ? 'true' : 'false'}
          >
            <option value="">Select a room type</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.slug}>
                {room.name} - {room.priceLabel}
              </option>
            ))}
          </select>
          {errors.roomType && (
            <p className="error-message" role="alert">
              {errors.roomType.message}
            </p>
          )}
        </div>

        {/* Special Requests */}
        <div>
          <label htmlFor="specialRequests" className="input-label">
            <MessageSquare className="inline w-4 h-4 mr-2" />
            Special Requests (Optional)
          </label>
          <textarea
            id="specialRequests"
            {...register('specialRequests')}
            rows={4}
            className="input-field resize-none"
            placeholder="Any special requirements or requests..."
            aria-invalid={errors.specialRequests ? 'true' : 'false'}
          />
          {errors.specialRequests && (
            <p className="error-message" role="alert">
              {errors.specialRequests.message}
            </p>
          )}
        </div>

        {/* Error Message */}
        {submitError && (
          <div
            className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg"
            role="alert"
          >
            {submitError}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="inline w-5 h-5 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            'Submit Booking Request'
          )}
        </button>

        {/* Disclaimer */}
        <p className="text-sm text-gray-500 text-center">
          By submitting this form, you agree to our{' '}
          <a href="/privacy" className="text-hotelPrimary hover:underline">
            Privacy Policy
          </a>{' '}
          and{' '}
          <a href="/privacy#terms" className="text-hotelPrimary hover:underline">
            Terms of Service
          </a>
          .
        </p>
      </motion.form>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Booking Request Received!"
        message="Thank you for your booking request. We will contact you shortly to confirm your reservation."
      />
    </>
  );
}
