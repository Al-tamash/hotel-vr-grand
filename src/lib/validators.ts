import { z } from 'zod';

/**
 * Validation Schemas for HOTEL VR GRAND
 * Using Zod for type-safe validation on both client and server
 */

// Phone number regex for Indian mobile numbers
const phoneRegex = /^(\+91[\-\s]?)?[0]?(91)?[789]\d{9}$/;

// Booking form validation schema
export const bookingSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  
  email: z
    .string()
    .email('Please enter a valid email address'),
  
  phone: z
    .string()
    .regex(phoneRegex, 'Please enter a valid Indian phone number'),
  
  checkIn: z
    .string()
    .min(1, 'Please select a check-in date')
    .refine((date) => new Date(date) >= new Date(new Date().setHours(0, 0, 0, 0)), {
      message: 'Check-in date cannot be in the past',
    }),
  
  checkOut: z
    .string()
    .min(1, 'Please select a check-out date'),
  
  roomType: z
    .string()
    .min(1, 'Please select a room type'),
  
  guests: z
    .number()
    .min(1, 'At least 1 guest is required')
    .max(6, 'Maximum 6 guests allowed'),
  
  specialRequests: z
    .string()
    .max(500, 'Special requests must be less than 500 characters')
    .optional(),
}).refine((data) => new Date(data.checkOut) > new Date(data.checkIn), {
  message: 'Check-out date must be after check-in date',
  path: ['checkOut'],
});

// Contact form validation schema
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  
  email: z
    .string()
    .email('Please enter a valid email address'),
  
  phone: z
    .string()
    .regex(phoneRegex, 'Please enter a valid Indian phone number')
    .optional()
    .or(z.literal('')),
  
  subject: z
    .string()
    .min(3, 'Subject must be at least 3 characters')
    .max(200, 'Subject must be less than 200 characters'),
  
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
});

// Type exports
export type BookingFormData = z.infer<typeof bookingSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
