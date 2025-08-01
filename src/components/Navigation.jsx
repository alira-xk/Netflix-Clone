import { NavLink } from 'react-router-dom';

export default function Navigation() {
  const linkClasses = ({ isActive }) =>
    `relative px-3 py-2 text-sm font-semibold tracking-wide uppercase transition-all duration-300 ease-in-out
     ${isActive ? 'text-red-600 border-b-2 border-red-600' : 'text-white hover:text-red-600'}`;

  return (
    <nav className="bg-black shadow-md z-10 w-full">
      <div className="max-w-5xl mx-auto">
        <ul className="flex justify-center space-x-6 p-3">
          {[
            { to: '/', label: 'Home' },
            { to: '/search', label: 'Search' },
            { to: '/downloads', label: 'Downloads' },
            { to: '/profile', label: 'Profile' },
            { to: '/watchlist', label: 'Watchlist' },
          ].map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={linkClasses}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}