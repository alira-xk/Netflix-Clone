import { useEffect, useState } from 'react';
import Row from '../components/Row';
import requests from '../utils/requests';
import axios from 'axios';

const base_url = 'https://image.tmdb.org/t/p/original';

export default function HomePage() {
  const [banners, setBanners] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    async function fetchBannerMovies() {
      const res = await axios.get(requests.fetchTrending);
      setBanners(res.data.results);
    }
    fetchBannerMovies();
  }, []);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [banners]);

  const current = banners[currentIndex];

  return (
    <div className="bg-black text-white min-h-screen">
      
      {current && (
        <header
          className="h-[60vh] bg-cover bg-center flex items-end p-8 transition-all duration-1000"
          style={{ backgroundImage: `url(${base_url}${current.backdrop_path})` }}
        >
          <div className="bg-gradient-to-t from-black/80 to-transparent p-4 w-full max-w-3xl">
            <h1 className="text-4xl font-bold mb-3">{current.title || current.name}</h1>
            <p className="text-sm text-gray-300 line-clamp-3">
              {current.overview || 'No description available.'}
            </p>
          </div>
        </header>
      )}

    
      <section className="space-y-10 p-6">
        <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
        <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
        <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
        <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} />
      </section>
    </div>
  );
}
