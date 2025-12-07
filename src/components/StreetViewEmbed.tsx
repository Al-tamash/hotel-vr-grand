import React from 'react';

/**
 * StreetViewEmbed Component
 * Renders a Google Maps Street View iframe in a responsive container
 */
export default function StreetViewEmbed() {
  return (
    <div className="w-full h-full min-h-[450px] rounded-2xl overflow-hidden shadow-lg border border-gray-200">
      <iframe
        src="https://www.google.com/maps/embed?pb=!4v1765100193853!6m8!1m7!1sCAoSHENJQUJJaEFTSUxIMTNpTlhwN3l5ZXd4Njk5VnE.!2m2!1d17.66470718971889!2d80.88190008939331!3f352.8796686773965!4f-0.5148842297545428!5f0.7820865974627469"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: '450px' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Hotel VR Grand Street View"
      ></iframe>
    </div>
  );
}
