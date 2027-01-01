import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Footer: React.FC = () => {
  const { user } = useAuth();

  return (
    <footer className="border-t border-gray-800 bg-gray-950 py-8 text-sm text-gray-400">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div>
          <div className="flex items-center gap-2 font-semibold text-amber-400">
            <img src="/logo.jpg" alt="Grand Hotel" className="h-6 w-6 rounded object-cover" />
            <span>Grand Hotel</span>
          </div>
          <p className="mt-2 max-w-md text-xs text-gray-500">
            Experience unparalleled comfort and convenience. Your perfect stay, every time.
          </p>
        </div>

        <div className="flex flex-col gap-1.5 sm:text-right">
          <span className="font-semibold text-gray-200">Quick Links</span>
          <Link to="/" className="hover:text-amber-400">Home</Link>
          <Link to="/book" className="hover:text-amber-400">Book Now</Link>
          <Link to="/profile" className="hover:text-amber-400">Profile</Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="hover:text-amber-400">Admin Dashboard</Link>
          )}
        </div>
      </div>
    </footer>
  );
};
