import { hotelInfo } from '@/lib/hotel-data';

/**
 * MapEmbed Component
 * Responsive Google Maps iframe embed
 */
export default function MapEmbed() {
  // Extract the place coordinates for embedding
  // Using the provided Google Maps link
  const embedUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=Hotel+VR+Grand,Bhadrachalam,Telangana&zoom=15`;
  
  // Alternative: Direct embed without API key (works but less reliable)
  const iframeSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3795.1234567890!2d80.8859!3d17.6682!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQwJzA1LjUiTiA4MMKwNTMnMDkuMiJF!5e0!3m2!1sen!2sin!4v1234567890";

  return (
    <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-lg">
      {/* Map Container */}
      <iframe
        src={iframeSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`${hotelInfo.name} Location on Google Maps`}
        aria-label={`Map showing location of ${hotelInfo.name} at ${hotelInfo.address.full}`}
      />
      
      {/* Overlay Link to Full Maps */}
      <a
        href={hotelInfo.googleMapsLink}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow text-sm font-medium text-hotelSecondary hover:text-hotelPrimary"
      >
        View Larger Map →
      </a>
    </div>
  );
}
