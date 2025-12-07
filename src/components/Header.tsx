'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';
import { hotelInfo, navLinks } from '@/lib/hotel-data';
import { cn } from '@/lib/utils';

/**
 * Header Component
 * Responsive navigation with mobile hamburger menu
 * Includes logo, nav links, and CTA button
 */
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const router = useRouter();

  // Handle scroll effect for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [router.pathname]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      )}
      role="banner"
    >
      <div className="section-container">
        <nav
          className="flex items-center justify-between h-20"
          role="navigation"
          aria-label="Main navigation"
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-2 group"
            aria-label={`${hotelInfo.name} - Home`}
          >
            <div className="w-12 h-12 bg-hotelPrimary rounded-lg flex items-center justify-center">
              <span className="text-white font-serif font-bold text-xl">VR</span>
            </div>
            <div className="hidden sm:block">
              <span
                className={cn(
                  'font-serif font-bold text-xl transition-colors',
                  isScrolled ? 'text-hotelSecondary' : 'text-white'
                )}
              >
                {hotelInfo.name}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-hotelPrimary relative',
                  isScrolled ? 'text-hotelSecondary' : 'text-white',
                  router.pathname === link.href && 'text-hotelPrimary'
                )}
              >
                {link.label}
                {router.pathname === link.href && (
                  <motion.span
                    layoutId="underline"
                    className="absolute left-0 right-0 -bottom-1 h-0.5 bg-hotelPrimary"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${hotelInfo.phone}`}
              className={cn(
                'flex items-center space-x-2 text-sm font-medium transition-colors hover:text-hotelPrimary',
                isScrolled ? 'text-hotelSecondary' : 'text-white'
              )}
              aria-label={`Call us at ${hotelInfo.phone}`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">{hotelInfo.phone}</span>
            </a>
            <Link href="/booking" className="btn-primary">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'lg:hidden p-2 rounded-lg transition-colors',
              isScrolled
                ? 'text-hotelSecondary hover:bg-gray-100'
                : 'text-white hover:bg-white/10'
            )}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white border-t shadow-lg overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'block px-4 py-3 text-hotelSecondary font-medium hover:bg-muted hover:text-hotelPrimary transition-colors',
                      router.pathname === link.href &&
                        'bg-hotelPrimary/10 text-hotelPrimary'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="px-4 pt-4 border-t space-y-3">
                  <a
                    href={`tel:${hotelInfo.phone}`}
                    className="flex items-center space-x-2 text-hotelSecondary hover:text-hotelPrimary"
                  >
                    <Phone className="w-5 h-5" />
                    <span>{hotelInfo.phone}</span>
                  </a>
                  <Link
                    href="/booking"
                    className="btn-primary w-full text-center"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
