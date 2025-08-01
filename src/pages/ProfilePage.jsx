/* --- src/pages/ProfilePage.jsx --- */
import { useState } from 'react';

export default function ProfilePage() {
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState(true);

  const continueWatching = [
    {
      id: 1,
      title: 'Stranger Things',
      poster: 'https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg'
    },
    {
      id: 2,
      title: 'The Witcher',
      poster: 'https://image.tmdb.org/t/p/w500/zrPpUlehQaBf8YX2NrVrKK8IEpf.jpg'
    },
    {
      id: 3,
    title: 'Harry Potter',
    poster: 'https://image.tmdb.org/t/p/w500/hziiv14OpD73u9gAak4XDDfBKa2.jpg'
    }
  ];
  return (
    <div className="bg-black text-white min-h-screen p-6">
      <div className="max-w-3xl mx-auto bg-gray-900 rounded-lg p-6 shadow-lg">
        <div className="flex items-center gap-6 mb-6">
          <img
            src="https://i.pravatar.cc/100"
            alt="Profile"
            className="w-20 h-20 rounded-full border-2 border-red-600"
          />
          <div>
            <h2 className="text-2xl font-bold">John Doe</h2>
            <p className="text-gray-400">john.doe@example.com</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-1">Theme</label>
            <select
              className="w-full bg-gray-800 text-white p-2 rounded"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1">Language</label>
            <select
              className="w-full bg-gray-800 text-white p-2 rounded"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Urdu">Urdu</option>
              <option value="French">French</option>
            </select>
          </div>

          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold">Enable Notifications</label>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="w-5 h-5 text-red-600 focus:ring-red-500 border-gray-300 rounded"
            />
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Continue Watching</h3>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {continueWatching.map((item) => (
                <div
                  key={item.id}
                  className="min-w-[150px] bg-gray-800 rounded overflow-hidden shadow-md"
                >
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="w-full h-36 object-cover"
                  />
                  <p className="p-2 text-sm truncate">{item.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
