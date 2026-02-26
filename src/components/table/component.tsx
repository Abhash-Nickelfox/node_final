'use client';

import { useState } from 'react';

export default function table() {
  const [data, setData] = useState([
    { id: 1, name: 'John', age: 25 },
    { id: 2, name: 'Jane', age: 30 },
    { id: 3, name: 'Bob', age: 35 },
  ]);

  return (
    <table className="w-full table-auto border-collapse border border-gray-400">
      <thead className="bg-gray-100">
        <tr>
          <th className="px-4 py-2 border border-gray-400">ID</th>
          <th className="px-4 py-2 border border-gray-400">Name</th>
          <th className="px-4 py-2 border border-gray-400">Age</th>
        </tr>
      </thead>
      <tbody>
        {data.map((row) => (
          <tr key={row.id}>
            <td className="px-4 py-2 border border-gray-400">{row.id}</td>
            <td className="px-4 py-2 border border-gray-400">{row.name}</td>
            <td className="px-4 py-2 border border-gray-400">{row.age}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
