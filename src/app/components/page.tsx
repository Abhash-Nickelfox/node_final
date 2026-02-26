'use client';

import button from '@/components/button/component';
import table from '@/components/table/component';
import header from '@/components/header/component';
import footer from '@/components/footer/component';
import loader from '@/components/loader/component';
import sidebar from '@/components/sidebar/component';
import login from '@/components/login/component';
import signup from '@/components/signup/component';
export default function ComponentsDemo() {
  const sampleTableData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
  ];

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Component Showcase</h1>
        <p className="text-lg text-gray-600 mb-12">
          All generated components for react
        </p>
        
        
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">button</h2>
          <div className="flex gap-4">
            <button>Primary Button</button>
            <button>Secondary Button</button>
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">table</h2>
          <table data={sampleTableData} />
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 px-6">header</h2>
          <header />
        </div>
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 px-6">footer</h2>
          <footer />
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">loader</h2>
          <div className="flex justify-center p-8">
            <loader />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">sidebar</h2>
          <div className="h-96 border border-gray-200 rounded">
            <sidebar />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">login</h2>
          <div className="max-w-md mx-auto">
            <login />
          </div>
        </div>
        <div className="mb-8 p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4">signup</h2>
          <div className="max-w-md mx-auto">
            <signup />
          </div>
        </div>
      </div>
    </main>
  );
}
