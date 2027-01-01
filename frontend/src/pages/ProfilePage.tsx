import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { Booking } from '../types';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    api
      .getMyBookings()
      .then(setBookings)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load bookings'))
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto my-16 max-w-md px-4 text-center">
        <p className="text-gray-400">Please sign in to view your profile and bookings.</p>
        <Link
          to="/login"
          className="mt-4 inline-block rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          Sign In
        </Link>
      </div>
    );
  }

  const badgeClass = (status: Booking['status']) => {
    if (status === 'Confirmed') return 'bg-emerald-500/15 text-emerald-300';
    if (status === 'Cancelled') return 'bg-rose-500/15 text-rose-300';
    return 'bg-amber-500/15 text-amber-300';
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600/20 text-purple-400">
            <UserIcon className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{user.name}</h1>
            <p className="text-sm text-gray-400">{user.email}</p>
          </div>
        </div>
        <span className="rounded-full bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase text-purple-300">
          {user.role}
        </span>
      </div>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <Calendar className="h-5 w-5 text-purple-400" />
          <span>My Bookings</span>
        </h2>

        {error && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}

        {loading ? (
          <p className="text-sm text-gray-400">Loading your bookings...</p>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8 text-center">
            <p className="text-gray-400">You have no bookings yet.</p>
            <Link
              to="/book"
              className="mt-4 inline-block rounded-xl bg-purple-600 px-5 py-2 text-sm font-semibold text-white hover:bg-purple-500"
            >
              Book Now
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div
                key={b._id}
                className="rounded-2xl border border-gray-800 bg-gray-900 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-white">
                      {b.room?.type || b.hall?.type || `Booking (${b.bookingType})`}
                    </div>
                    {b.room?.type && b.hall?.type && (
                      <div className="text-xs text-gray-400">+ {b.hall.type}</div>
                    )}
                    <div className="mt-1 text-xs text-gray-400">
                      {b.checkInDate && new Date(b.checkInDate).toLocaleDateString()} –{' '}
                      {b.checkOutDate && new Date(b.checkOutDate).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(b.status)}`}>
                      {b.status}
                    </span>
                    <div className="mt-2 text-lg font-bold text-purple-400">
                      ₹{b.totalAmount.toLocaleString('en-IN')}
                    </div>
                  </div>
                </div>
                {b.foodOrders.length > 0 && (
                  <div className="mt-3 border-t border-gray-800 pt-3 text-xs text-gray-400">
                    Food:{' '}
                    {b.foodOrders.map((f) => `${f.name} × ${f.quantity}`).join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
