import React, { useEffect, useState } from 'react';
import { BarChart3, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { HALLS, ROOMS } from '../data/catalog';
import { Booking, DailyReport, MonthlyReport } from '../types';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [daily, setDaily] = useState<DailyReport | null>(null);
  const [monthly, setMonthly] = useState<MonthlyReport | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<'all' | 'room' | 'hall'>('all');
  const [error, setError] = useState('');

  const loadData = async (selectedDate: string) => {
    setError('');
    try {
      const d = new Date(selectedDate);
      const [dailyRes, monthlyRes, bookingsRes] = await Promise.all([
        api.getDailyReport(selectedDate),
        api.getMonthlyReport(d.getFullYear(), d.getMonth() + 1),
        api.getAllBookings(),
      ]);
      setDaily(dailyRes);
      setMonthly(monthlyRes);
      setBookings(bookingsRes);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load admin data');
    }
  };

  useEffect(() => {
    if (user?.role === 'admin') {
      loadData(date);
    }
  }, [user, date]);

  const handleStatusChange = async (id: string, status: 'Pending' | 'Confirmed' | 'Cancelled') => {
    try {
      const updated = await api.updateBookingStatus(id, status);
      setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status: updated.status } : b)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Status update failed');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="mx-auto my-16 max-w-md px-4 text-center text-gray-400">
        Admin access required. Please sign in with an admin account.
      </div>
    );
  }

  const filteredBookings = bookings.filter((b) => {
    if (filter === 'room') return b.bookingType === 'room' || b.bookingType === 'both';
    if (filter === 'hall') return b.bookingType === 'hall' || b.bookingType === 'both';
    return true;
  });

  const maxRevenue = Math.max(1, ...(monthly?.dailyBreakdown.map((d) => d.revenue) || [1]));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <div className="flex items-center justify-center gap-2 text-2xl font-bold text-purple-400">
        <ShieldCheck className="h-6 w-6" />
        <h1>Admin Dashboard</h1>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Daily & Monthly Reports */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white">Daily Report</h2>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="rounded-lg border border-gray-700 bg-gray-950 px-3 py-1 text-xs text-white"
            />
          </div>
          {daily && (
            <div className="space-y-2 text-sm text-gray-300">
              <div>Total Bookings: <span className="font-semibold text-white">{daily.totalBookings}</span></div>
              <div>Total Revenue: <span className="font-semibold text-purple-400">₹{daily.totalRevenue.toLocaleString('en-IN')}</span></div>
              <div>Room Bookings: {daily.roomBookings} | Hall Bookings: {daily.hallBookings}</div>
              {daily.topFoodItems.length > 0 && (
                <div className="pt-2">
                  <div className="text-xs font-semibold uppercase text-gray-400">Top Food Items</div>
                  <ul className="mt-1 list-disc pl-5 text-xs text-gray-300">
                    {daily.topFoodItems.map((item) => (
                      <li key={item.name}>{item.name}: {item.count}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 space-y-4">
          <h2 className="font-semibold text-white">Monthly Report</h2>
          {monthly && (
            <div className="space-y-2 text-sm text-gray-300">
              <div>Month: <span className="font-semibold text-white">{monthly.month}/{monthly.year}</span></div>
              <div>Total Bookings: <span className="font-semibold text-white">{monthly.totalBookings}</span></div>
              <div>Total Revenue: <span className="font-semibold text-purple-400">₹{monthly.totalRevenue.toLocaleString('en-IN')}</span></div>
            </div>
          )}
        </div>
      </div>

      {/* Monthly Revenue Chart */}
      {monthly && (
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <BarChart3 className="h-4 w-4 text-purple-400" />
            <span>Monthly Revenue Breakdown</span>
          </div>
          <div className="mt-4 flex h-36 items-end gap-1">
            {monthly.dailyBreakdown.map((d) => (
              <div
                key={d.day}
                title={`Day ${d.day}: ₹${d.revenue}`}
                className="flex flex-1 flex-col items-center justify-end h-full"
              >
                <div
                  className="w-full rounded-t bg-purple-500/80"
                  style={{ height: `${Math.max(4, (d.revenue / maxRevenue) * 100)}%` }}
                />
                <span className="mt-1 text-[10px] text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Inventory Snapshot */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="font-semibold text-white">Inventory Snapshot</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase text-gray-400">Rooms</h3>
            {ROOMS.map((r) => (
              <div key={r.id} className="flex justify-between rounded-lg bg-gray-950 px-3 py-2 text-xs">
                <span className="text-gray-200">{r.type}</span>
                <span className="text-purple-400">{r.total} available</span>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase text-gray-400">Halls</h3>
            {HALLS.map((h) => (
              <div key={h.id} className="flex justify-between rounded-lg bg-gray-950 px-3 py-2 text-xs">
                <span className="text-gray-200">{h.type}</span>
                <span className="text-purple-400">{h.total} available</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-white">Bookings</h2>
          <div className="flex gap-2">
            {(['all', 'room', 'hall'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3 py-1 text-xs font-medium capitalize ${
                  filter === tab ? 'bg-purple-600 text-white' : 'bg-gray-800 text-gray-300'
                }`}
              >
                {tab === 'all' ? 'All Bookings' : `${tab} Bookings`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="border-b border-gray-800 text-gray-400">
              <tr>
                <th className="py-2 pr-4">Guest</th>
                <th className="py-2 pr-4">Type / Resource</th>
                <th className="py-2 pr-4">Dates</th>
                <th className="py-2 pr-4">Total</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {filteredBookings.map((b) => {
                const guest = typeof b.user === 'object' ? `${b.user.name} (${b.user.email})` : b.user;
                return (
                  <tr key={b._id}>
                    <td className="py-2.5 pr-4">{guest}</td>
                    <td className="py-2.5 pr-4">{b.room?.type || b.hall?.type || b.bookingType}</td>
                    <td className="py-2.5 pr-4">
                      {b.checkInDate ? new Date(b.checkInDate).toLocaleDateString() : '-'} –{' '}
                      {b.checkOutDate ? new Date(b.checkOutDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-purple-400">
                      ₹{b.totalAmount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-2.5 pr-4">{b.status}</td>
                    <td className="py-2.5">
                      <select
                        value={b.status}
                        onChange={(e) =>
                          handleStatusChange(b._id, e.target.value as 'Pending' | 'Confirmed' | 'Cancelled')
                        }
                        className="rounded border border-gray-700 bg-gray-950 px-2 py-1 text-xs text-white"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-gray-500">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
