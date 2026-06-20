// src/App.js
import React, { useState } from 'react';
import MovieList from './components/MovieList';
import Filter from './components/Filter';

const initialMovieSet = [
  {
    id: 1,
    title: "Inception",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    posterURL: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80",
    rating: 8.8
  },
  {
    id: 2,
    title: "Interstellar",
    description: "When Earth becomes uninhabitable, a team of explorers travels through a wormhole in space in an attempt to ensure humanity's survival.",
    posterURL: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&q=80",
    rating: 8.7
  },
  {
    id: 3,
    title: "The Dark Knight",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    posterURL: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=500&q=80",
    rating: 9.0
  }
];

function App() {
  // --- React Hook Core States ---
  const [movies, setMovies] = useState(initialMovieSet);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  // Form State for Adding New Movies
  const [newMovie, setNewMovie] = useState({ title: "", description: "", posterURL: "", rating: "" });

  // --- Dynamic Filtering Logic ---
  const filteredMovies = movies.filter(movie => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase().trim());
    const matchesRating = movie.rating >= ratingFilter;
    return matchesTitle && matchesRating;
  });

  // --- Add Movie Submission Handler ---
  const handleAddMovieSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.rating) {
      alert("Please provide at least a title and a rating value.");
      return;
    }

    const movieToAdd = {
      id: Date.now(), // Unique ID marker generation
      title: newMovie.title,
      description: newMovie.description || "No description provided.",
      posterURL: newMovie.posterURL || "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80",
      rating: parseFloat(newMovie.rating) || 0
    };

    setMovies([...movies, movieToAdd]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: "" }); // Reset input form
  };

  return (
    <div className="bg-slate-50 min-height-screen text-slate-800 font-sans antialiased pb-16">
      {/* Structural Header Hero Title */}
      <div className="bg-slate-900 text-white py-10 px-4 mb-8 shadow-md">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight">🎬 CineManage Hub</h1>
          <p className="text-slate-400 mt-2 text-sm">React Hook State Collection Architecture Checkpoint</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Side Column: Add New Movie Structural Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 sticky top-6">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-slate-800">➕ Add New Favorite</h2>
              <form onSubmit={handleAddMovieSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Movie Title *</label>
                  <input 
                    type="text" required value={newMovie.title}
                    onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                  <textarea 
                    rows="3" value={newMovie.description}
                    onChange={(e) => setNewMovie({...newMovie, description: e.target.value})}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Image URL</label>
                  <input 
                    type="url" value={newMovie.posterURL}
                    onChange={(e) => setNewMovie({...newMovie, posterURL: e.target.value})}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Rating (0 - 10) *</label>
                  <input 
                    type="number" step="0.1" min="0" max="10" required value={newMovie.rating}
                    onChange={(e) => setNewMovie({...newMovie, rating: e.target.value})}
                    className="w-full px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl shadow-sm transition-colors duration-200 text-sm"
                >
                  Save Movie Entry
                </button>
              </form>
            </div>
          </div>

          {/* Main Column: Filter Dashboard + List Results */}
          <div className="lg:col-span-3">
            <Filter 
              titleFilter={titleFilter} setTitleFilter={setTitleFilter}
              ratingFilter={ratingFilter} setRatingFilter={setRatingFilter}
            />
            <MovieList movies={filteredMovies} />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;