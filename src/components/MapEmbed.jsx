import React from 'react';

function MapEmbed() {
  return (
    <div className="w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
      {/* Placeholder for Google Maps iframe */}
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.5057700000003!2d106.8241!3d-6.1950!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQ5JzQyLjAiTiAxMDbCsDQ5JzQyLjAiRQ!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokasi Toko Kelonton Ajat"
      ></iframe>
    </div>
  );
}

export default MapEmbed;