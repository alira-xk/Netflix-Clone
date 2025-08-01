import { useEffect, useState } from 'react';
import axios from 'axios';

const base_url = "https://image.tmdb.org/t/p/original/";

export default function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(fetchUrl);
      setMovies(request.data.results);
    }
    fetchData();
  }, [fetchUrl]);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <div className="flex overflow-x-scroll scrollbar-hide space-x-4">
        {movies.map(movie => (
          <img
            key={movie.id}
            className="w-40 object-cover rounded-sm hover:scale-105 transition duration-200"
            src={`${base_url}${movie.poster_path}`}
            alt={movie.title || movie.name}
          />
        ))}
      </div>
    </div>
  );
}
