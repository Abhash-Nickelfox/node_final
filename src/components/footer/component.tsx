'use client';


export default function Footer() {
  return (
    <footer className="bg-gray-200 text-gray-600 p-4 text-center">
      <p>&copy; 2024 My Company</p>
      <ul className="flex justify-center space-x-4">
        <li>
          <a href="#" className="hover:text-gray-900">About</a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-900">Contact</a>
        </li>
        <li>
          <a href="#" className="hover:text-gray-900">Terms</a>
        </li>
      </ul>
    </footer>
  );
}
