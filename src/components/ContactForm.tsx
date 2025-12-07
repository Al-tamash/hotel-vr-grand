'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Mail, Phone, MessageSquare, Loader2 } from 'lucide-react';
import { contactSchema, ContactFormData } from '@/lib/validators';
import { SuccessModal } from './Modal';

/**
 * ContactForm Component
 * Contact form with validation
 */
export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Simulate API call - in production, connect to a real endpoint
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      console.log('Contact form submitted:', data);
      
      setShowSuccess(true);
      reset();
    } catch (error) {
      setSubmitError('Something went wrong. Please try again.');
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
          Send Us a Message
        </h3>

        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="input-label">
            <User className="inline w-4 h-4 mr-2" />
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            {...register('name')}
            className="input-field"
            placeholder="Your name"
            aria-invalid={errors.name ? 'true' : 'false'}
          />
          {errors.name && (
            <p className="error-message" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email & Phone Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Email */}
          <div>
            <label htmlFor="contact-email" className="input-label">
              <Mail className="inline w-4 h-4 mr-2" />
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              {...register('email')}
              className="input-field"
              placeholder="your@email.com"
              aria-invalid={errors.email ? 'true' : 'false'}
            />
            {errors.email && (
              <p className="error-message" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="contact-phone" className="input-label">
              <Phone className="inline w-4 h-4 mr-2" />
              Phone (Optional)
            </label>
            <input
              id="contact-phone"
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
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="contact-subject" className="input-label">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            {...register('subject')}
            className="input-field"
            placeholder="How can we help you?"
            aria-invalid={errors.subject ? 'true' : 'false'}
          />
          {errors.subject && (
            <p className="error-message" role="alert">
              {errors.subject.message}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label htmlFor="contact-message" className="input-label">
            <MessageSquare className="inline w-4 h-4 mr-2" />
            Message *
          </label>
          <textarea
            id="contact-message"
            {...register('message')}
            rows={5}
            className="input-field resize-none"
            placeholder="Your message..."
            aria-invalid={errors.message ? 'true' : 'false'}
          />
          {errors.message && (
            <p className="error-message" role="alert">
              {errors.message.message}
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
              Sending...
            </>
          ) : (
            'Send Message'
          )}
        </button>
      </motion.form>

      {/* Success Modal */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => setShowSuccess(false)}
        title="Message Sent!"
        message="Thank you for contacting us. We will get back to you as soon as possible."
      />
    </>
  );
}
