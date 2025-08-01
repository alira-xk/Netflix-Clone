/* --- src/pages/SearchPage.jsx --- */
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const base_url = 'https://image.tmdb.org/t/p/original';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const resultsRef = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return setResults([]);
      console.log('Searching for:', query);
      setLoading(true);
      try {
        const res = await axios.get(`https://api.themoviedb.org/3/search/multi`, {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
            query,
          },
        });
        console.log('Results:', res.data.results);
        const filtered = res.data.results.filter(item => item.poster_path);
        setResults(filtered);
        setSelectedIndex(0);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchResults();
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (results.length === 0) return;

      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === 'Enter') {
        const selected = results[selectedIndex];
        if (selected) navigate(`/movie/${selected.id}`);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [results, selectedIndex]);

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <input
  type="text"
  placeholder="Search for a movie or TV show..."
  className="w-full p-3 text-white bg-gray-800 rounded mb-6 placeholder-gray-400"
  value={query}
  onChange={(e) => setQuery(e.target.value)}
/>

      {loading && <p className="text-center text-gray-400">Loading...</p>}

      {results.length === 0 && query && !loading && (
        <p className="text-gray-400">No results found.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {results.map((item, index) => (
          <div
            key={item.id}
            className={`relative group cursor-pointer border-2 ${index === selectedIndex ? 'border-red-500' : 'border-transparent'} rounded`}
            onClick={() => navigate(`/movie/${item.id}`)}
            ref={(el) => (resultsRef.current[index] = el)}
          >
            <img
              src={`${base_url}${item.poster_path}`}
              alt={item.title || item.name}
              className="w-full rounded hover:scale-105 transition duration-200"
            />
            <p className="text-sm mt-2 text-center">{item.title || item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}