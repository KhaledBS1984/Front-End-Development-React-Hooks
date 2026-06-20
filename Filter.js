// src/components/Filter.js
import React from 'react';

const Filter = ({ titleFilter, setTitleFilter, ratingFilter, setRatingFilter }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
      <div className="w-full md:w-1/2">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Search by Title</label>
        <input 
          type="text"
          placeholder="Type movie name..."
          value={titleFilter}
          onChange={(e) => setTitleFilter(e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 bg-gray-50"
        />
      </div>
      <div className="w-full md:w-1/3">
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Minimum Star Rating</label>
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(Number(e.target.value))}
          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700 bg-gray-50"
        >
          <option value={0}>All Ratings</option>
          <option value={8}>⭐ 8.0+ Stars</option>
          <option value={8.5}>⭐ 8.5+ Stars</option>
          <option value={9}>⭐ 9.0+ Stars</option>
        </select>
      </div>
    </div>
  );
};

export default Filter;