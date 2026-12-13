
import React from 'react';
import { PhoneIcon } from './icons';

const FloatingCallButton: React.FC = () => {
  return (
    <a
      href="tel:+8801909206643"
      className="md:hidden fixed bottom-6 right-6 z-50 bg-[#04A6E7] text-white rounded-full p-4 shadow-lg flex items-center justify-center animate-gentle-pulse"
      aria-label="Call Us"
      style={{ transform: 'translateZ(0)' }}
    >
      <PhoneIcon className="h-6 w-6" />
    </a>
  );
};

export default FloatingCallButton;