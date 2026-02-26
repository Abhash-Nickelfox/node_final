'use client';

import { useState } from 'react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-gray-200 p-4 shadow-md">
      <button
        className="absolute top-4 right-4 rounded-full bg-gray-500 p-2 text-white"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? 'Close' : 'Open'}
      </button>
      {isOpen && (
        <ul className="mt-12 flex flex-col gap-4">
          <li className="cursor-pointer py-2 px-4 hover:bg-gray-300">
            Dashboard
          </li>
          <li className="cursor-pointer py-2 px-4 hover:bg-gray-300">
            Settings
          </li>
          <li className="cursor-pointer py-2 px-4 hover:bg-gray-300">
            Profile
          </li>
        </ul>
      )}
    </div>
  );
}
