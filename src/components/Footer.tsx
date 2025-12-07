import Link from 'next/link';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { hotelInfo, footerLinks } from '@/lib/hotel-data';

/**
 * Footer Component
 * Contains contact info, quick links, and social media
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-hotelSecondary text-white" role="contentinfo">
      {/* Main Footer Content */}
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Hotel Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-hotelPrimary rounded-lg flex items-center justify-center">
                <span className="text-white font-serif font-bold text-xl">VR</span>
              </div>
              <span className="font-serif font-bold text-xl">{hotelInfo.name}</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Experience luxury and comfort in the heart of Bhadrachalam. 
              Your perfect getaway for pilgrimage and leisure.
            </p>
            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href={hotelInfo.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-hotelPrimary transition-colors"
                aria-label="Follow us on Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={hotelInfo.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-hotelPrimary transition-colors"
                aria-label="Follow us on Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={hotelInfo.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-hotelPrimary transition-colors"
                aria-label="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-hotelPrimary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Policies</h3>
            <ul className="space-y-3">
              {footerLinks.policies.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-300 hover:text-hotelPrimary transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${hotelInfo.phone}`}
                  className="flex items-start space-x-3 text-gray-300 hover:text-hotelPrimary transition-colors group"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-hotelPrimary" />
                  <span className="text-sm">{hotelInfo.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${hotelInfo.email}`}
                  className="flex items-start space-x-3 text-gray-300 hover:text-hotelPrimary transition-colors group"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-hotelPrimary" />
                  <span className="text-sm">{hotelInfo.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={hotelInfo.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-3 text-gray-300 hover:text-hotelPrimary transition-colors group"
                >
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-hotelPrimary" />
                  <span className="text-sm">{hotelInfo.address.full}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>
              © {currentYear} {hotelInfo.name}. All rights reserved.
            </p>
            <p>
              Crafted with ❤️ in Bhadrachalam
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
