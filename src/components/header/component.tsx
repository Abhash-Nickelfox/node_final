'use client';


import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="flex justify-between items-center py-4 bg-gray-800 text-white">
      <h1 className="text-3xl font-bold">Logo</h1>
      <button
        className="lg:hidden flex justify-center w-8 h-8 bg-gray-600 hover:bg-gray-700"
        onClick={handleToggle}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h8m-8 6h16"
          />
        </svg>
      </button>
      <ul
        className={`lg:flex flex-grow justify-end ${
          isOpen ? 'block' : 'hidden'
        } lg:block`}
      >
        <li className="lg:ml-6">
          <a href="#" className="text-lg hover:text-gray-300">
            Home
          </a>
        </li>
        <li className="lg:ml-6">
          <a href="#" className="text-lg hover:text-gray-300">
            About
          </a>
        </li>
      </ul>
    </nav>
  );
}
