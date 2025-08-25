'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Fuse from 'fuse.js';
import { calculators } from '@/lib/calc/registry';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState(calculators);

  // Configure Fuse.js for fuzzy search
  const fuse = new Fuse(calculators, {
    keys: ['title', 'description', 'category', 'id'],
    threshold: 0.3,
    includeScore: true,
  });

  useEffect(() => {
    if (query.trim() === '') {
      setResults(calculators);
    } else {
      const searchResults = fuse.search(query);
      setResults(searchResults.map(result => result.item));
    }
  }, [query]);

  const categoryNames: Record<string, string> = {
    finance: 'Finance',
    health: 'Health & Fitness',
    math: 'Mathematics',
    converter: 'Converters',
    construction: 'Construction',
    datetime: 'Date & Time'
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Search Calculators</h1>
          
          {/* Search Input */}
          <div className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Search for calculators..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-gray-600 mt-2">
            {results.length} calculator{results.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Search Results */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((calculator) => (
            <Link
              key={calculator.id}
              href={`/${calculator.category}/${calculator.slug}`}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-2">
                <h2 className="text-lg font-semibold text-gray-900">
                  {calculator.title}
                </h2>
                <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                  {categoryNames[calculator.category]}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">
                {calculator.description}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-blue-600 text-sm font-medium">
                  Use Calculator →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {results.length === 0 && query && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No calculators found for "{query}"</p>
            <p className="text-gray-400 mt-2">Try a different search term</p>
          </div>
        )}
      </div>
    </main>
  );
}
