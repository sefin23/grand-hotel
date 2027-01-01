import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CalendarCheck, Home, LogIn, LogOut, ShieldCheck, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const linkClass = (path: string) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
      pathname === path
        ? 'bg-amber-600/20 text-amber-300'
        : 'text-gray-300 hover:text-white hover:bg-gray-800'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gray-800 bg-gray-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 text-lg font-bold text-amber-400">
          <img src="/logo.jpg" alt="Grand Hotel" className="h-8 w-8 rounded-lg object-cover" />
          <span>Grand Hotel</span>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-3">
          <Link to="/" className={linkClass('/')}>
            <Home className="h-4 w-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <Link to="/book" className={linkClass('/book')}>
            <CalendarCheck className="h-4 w-4" />
            <span>Book Now</span>
          </Link>

          {user ? (
            <>
              <Link to="/profile" className={linkClass('/profile')}>
                <UserIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" className={linkClass('/admin')}>
                  <ShieldCheck className="h-4 w-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-500"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={linkClass('/login')}>
                <LogIn className="h-4 w-4" />
                <span>Login</span>
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-amber-500 px-3 py-1.5 text-sm font-semibold text-gray-950 transition hover:bg-amber-400"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
