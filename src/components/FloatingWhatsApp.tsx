import React from 'react';

const WHATSAPP_FLOAT_HREF =
  'https://wa.me/5511959994080?text=Ol%C3%A1!%20Conheci%20a%20Cris%20Bronze%20pelo%20site%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20os%20servi%C3%A7os.';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={WHATSAPP_FLOAT_HREF}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Cris Bronze no WhatsApp"
      className="whatsapp-float-btn fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center w-14 h-14 sm:w-auto sm:h-12 sm:px-5 sm:gap-2.5 rounded-full bg-[#650817] text-white border border-white/15 hover:bg-[#46040F] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-[#C58A32]"
    >
      {/* Clean white WhatsApp emblem */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6 sm:w-5 sm:h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.45 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.14h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.23 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.78.97-.15.17-.29.19-.54.06-.25-.12-1.04-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.13.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.47-.29Z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.06em] whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
};
