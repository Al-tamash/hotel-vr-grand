import type { NextApiRequest, NextApiResponse } from 'next';
import { z } from 'zod';

/**
 * Booking API Route
 * POST /api/book - Handles booking form submissions
 * 
 * Server-side validation using Zod
 * Returns success/error responses
 * 
 * To integrate with email services:
 * 1. Install SendGrid: npm install @sendgrid/mail
 * 2. Add SENDGRID_API_KEY to .env.local
 * 3. Uncomment the email sending code below
 */

// Validation schema (matching client-side)
const bookingSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10),
  checkIn: z.string().min(1),
  checkOut: z.string().min(1),
  roomType: z.string().min(1),
  guests: z.number().min(1).max(6),
  specialRequests: z.string().max(500).optional(),
});

type BookingData = z.infer<typeof bookingSchema>;

interface ApiResponse {
  success: boolean;
  message: string;
  bookingId?: string;
  error?: string;
  errors?: z.ZodIssue[];
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method not allowed',
      error: 'Only POST requests are accepted',
    });
  }

  try {
    // Parse and validate request body
    const validationResult = bookingSchema.safeParse(req.body);

    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        error: 'Please check your input and try again',
        errors: validationResult.error.issues,
      });
    }

    const bookingData: BookingData = validationResult.data;

    // Generate a booking reference number
    const bookingId = `VRG-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;

    // Log the booking (for development)
    console.log('New Booking Request:', {
      bookingId,
      ...bookingData,
      timestamp: new Date().toISOString(),
    });

    /**
     * EMAIL INTEGRATION - SendGrid Example
     * Uncomment and configure to send actual emails
     * 
     * Install: npm install @sendgrid/mail
     * 
     * const sgMail = require('@sendgrid/mail');
     * sgMail.setApiKey(process.env.SENDGRID_API_KEY);
     * 
     * // Email to hotel admin
     * await sgMail.send({
     *   to: process.env.EMAIL_TO || 'bookings@hotelvrgrand.com',
     *   from: process.env.EMAIL_FROM || 'noreply@hotelvrgrand.com',
     *   subject: `New Booking Request: ${bookingId}`,
     *   html: `
     *     <h2>New Booking Request</h2>
     *     <p><strong>Booking ID:</strong> ${bookingId}</p>
     *     <p><strong>Name:</strong> ${bookingData.name}</p>
     *     <p><strong>Email:</strong> ${bookingData.email}</p>
     *     <p><strong>Phone:</strong> ${bookingData.phone}</p>
     *     <p><strong>Check-in:</strong> ${bookingData.checkIn}</p>
     *     <p><strong>Check-out:</strong> ${bookingData.checkOut}</p>
     *     <p><strong>Room Type:</strong> ${bookingData.roomType}</p>
     *     <p><strong>Guests:</strong> ${bookingData.guests}</p>
     *     <p><strong>Special Requests:</strong> ${bookingData.specialRequests || 'None'}</p>
     *   `,
     * });
     * 
     * // Confirmation email to guest
     * await sgMail.send({
     *   to: bookingData.email,
     *   from: process.env.EMAIL_FROM || 'noreply@hotelvrgrand.com',
     *   subject: `Booking Confirmation - ${bookingId} | HOTEL VR GRAND`,
     *   html: `
     *     <h2>Thank you for your booking request!</h2>
     *     <p>Dear ${bookingData.name},</p>
     *     <p>We have received your booking request. Our team will contact you shortly to confirm your reservation.</p>
     *     <p><strong>Booking Reference:</strong> ${bookingId}</p>
     *     <p><strong>Check-in:</strong> ${bookingData.checkIn}</p>
     *     <p><strong>Check-out:</strong> ${bookingData.checkOut}</p>
     *     <br>
     *     <p>For immediate assistance, please call: +91 91540 41125</p>
     *     <br>
     *     <p>Warm regards,</p>
     *     <p>Team HOTEL VR GRAND</p>
     *   `,
     * });
     */

    /**
     * EMAIL INTEGRATION - Nodemailer Example
     * For SMTP-based email sending
     * 
     * Install: npm install nodemailer
     * 
     * const nodemailer = require('nodemailer');
     * 
     * const transporter = nodemailer.createTransport({
     *   host: process.env.SMTP_HOST,
     *   port: parseInt(process.env.SMTP_PORT || '587'),
     *   secure: false,
     *   auth: {
     *     user: process.env.SMTP_USER,
     *     pass: process.env.SMTP_PASS,
     *   },
     * });
     * 
     * await transporter.sendMail({
     *   from: process.env.EMAIL_FROM,
     *   to: process.env.EMAIL_TO,
     *   subject: `New Booking Request: ${bookingId}`,
     *   html: '... email content ...',
     * });
     */

    /**
     * DATABASE INTEGRATION - Prisma Example
     * Store bookings in a database
     * 
     * import { prisma } from '@/lib/prisma';
     * 
     * const booking = await prisma.booking.create({
     *   data: {
     *     bookingId,
     *     name: bookingData.name,
     *     email: bookingData.email,
     *     phone: bookingData.phone,
     *     checkIn: new Date(bookingData.checkIn),
     *     checkOut: new Date(bookingData.checkOut),
     *     roomType: bookingData.roomType,
     *     guests: bookingData.guests,
     *     specialRequests: bookingData.specialRequests,
     *     status: 'PENDING',
     *   },
     * });
     */

    // Return success response
    return res.status(200).json({
      success: true,
      message: 'Booking request submitted successfully!',
      bookingId,
    });

  } catch (error) {
    console.error('Booking API Error:', error);
    
    return res.status(500).json({
      success: false,
      message: 'An error occurred while processing your request',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
}
