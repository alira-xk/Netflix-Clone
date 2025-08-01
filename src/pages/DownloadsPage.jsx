/* --- src/pages/DownloadsPage.jsx --- */
import { useState } from 'react';

const dummyDownloads = [
  {
    id: 1,
    title: 'Stranger Things',
    poster: 'https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg',
    status: 'Downloaded'
  },
  {
    id: 2,
    title: 'Harry Potter',
    poster: 'https://image.tmdb.org/t/p/w500/hziiv14OpD73u9gAak4XDDfBKa2.jpg',
    status: 'Downloading...'
  },
  {
    id: 3,
    title: 'The Witcher',
    poster: 'https://image.tmdb.org/t/p/w500/zrPpUlehQaBf8YX2NrVrKK8IEpf.jpg',
    status: 'Queued'
  }
];

export default function DownloadsPage() {
  const [downloads] = useState(dummyDownloads);

  return (
    <div className="bg-black text-white min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Downloads</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {downloads.map((item) => (
          <div
            key={item.id}
            className="bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-red-500/30 transition-shadow duration-300"
          >
            <img
              src={item.poster}
              alt={item.title}
              className="w-full h-72 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p
                className={`text-sm px-3 py-1 rounded-full inline-block ${
                  item.status === 'Downloaded'
                    ? 'bg-green-600'
                    : item.status === 'Downloading...'
                    ? 'bg-yellow-600'
                    : 'bg-gray-600'
                }`}
              >
                {item.status}
              </p>
              <button className="block mt-4 w-full text-sm py-2 rounded bg-red-600 hover:bg-red-700 transition">
                {item.status === 'Downloaded' ? 'Play Now' : 'Cancel'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
