// src/components/MovieCard.js
import React from 'react';

const MovieCard = ({ title, description, posterURL, rating }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col justify-between border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
      <div>
        <div className="relative">
          <img 
            src={posterURL || "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80"} 
            alt={title} 
            className="w-full h-72 object-cover"
          />
          <div className="absolute top-4 right-4 bg-yellow-400 text-slate-900 font-bold px-3 py-1 rounded-full shadow-md text-sm flex items-center gap-1">
            ⭐ {rating.toFixed(1)}
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-1">{title}</h3>
          <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;