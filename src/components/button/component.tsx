'use client';

import { useState } from 'react';

export default function Button() {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <button
      className={`py-2 px-4 bg-blue-500 text-white rounded-lg hover:bg-blue-700 ${isHovered ? 'scale-105' : ''}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      Click me
    </button>
  );
}
