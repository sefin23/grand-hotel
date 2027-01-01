import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BedDouble, Building, Check, Minus, Plus, UtensilsCrossed } from 'lucide-react';
import { FOOD_ITEMS, HALLS, ROOMS } from '../data/catalog';
import { HallOption, RoomOption } from '../types';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

type BookingType = 'room' | 'hall' | 'both';

export const BookingPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [bookingType, setBookingType] = useState<BookingType>('room');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<RoomOption | null>(null);
  const [selectedHall, setSelectedHall] = useState<HallOption | null>(null);
  const [foodQty, setFoodQty] = useState<Record<string, number>>({});
  const [showPayment, setShowPayment] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const nights = useMemo(() => {
    if (!checkInDate || !checkOutDate) return 1;
    const diff = (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) / (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.ceil(diff) : 1;
  }, [checkInDate, checkOutDate]);

  const foodOrders = useMemo(
    () =>
      FOOD_ITEMS.filter((item) => (foodQty[item.foodId] || 0) > 0).map((item) => ({
        ...item,
        quantity: foodQty[item.foodId],
      })),
    [foodQty]
  );

  const totalAmount = useMemo(() => {
    let total = 0;
    if ((bookingType === 'room' || bookingType === 'both') && selectedRoom) {
      total += selectedRoom.price * nights;
    }
    if ((bookingType === 'hall' || bookingType === 'both') && selectedHall) {
      total += selectedHall.price;
    }
    for (const item of foodOrders) {
      total += item.price * item.quantity;
    }
    return total;
  }, [bookingType, selectedRoom, selectedHall, nights, foodOrders]);

  const updateFood = (foodId: string, delta: number) => {
    setFoodQty((prev) => ({
      ...prev,
      [foodId]: Math.max(0, (prev[foodId] || 0) + delta),
    }));
  };

  const handleProceed = () => {
    setError('');
    if (!user) {
      navigate('/login');
      return;
    }
    if (!checkInDate || !checkOutDate) {
      setError('Please select both check-in and check-out dates.');
      return;
    }
    if (new Date(checkOutDate) <= new Date(checkInDate)) {
      setError('Check-out date must be after check-in date.');
      return;
    }
    if ((bookingType === 'room' || bookingType === 'both') && !selectedRoom) {
      setError('Please select a room.');
      return;
    }
    if ((bookingType === 'hall' || bookingType === 'both') && !selectedHall) {
      setError('Please select a hall.');
      return;
    }
    setShowPayment(true);
  };

  const handleConfirmBooking = async () => {
    setSubmitting(true);
    setError('');
    try {
      await api.createBooking({
        bookingType,
        checkInDate,
        checkOutDate,
        room:
          bookingType !== 'hall' && selectedRoom
            ? { id: selectedRoom.id, type: selectedRoom.type, price: selectedRoom.price }
            : undefined,
        hall:
          bookingType !== 'room' && selectedHall
            ? { id: selectedHall.id, type: selectedHall.type, price: selectedHall.price }
            : undefined,
        foodOrders,
        totalAmount,
      });
      setShowPayment(false);
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create booking');
      setShowPayment(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-purple-400">Create Your Booking</h1>

        {/* Booking Type Tabs */}
        <div className="mt-5 inline-flex gap-2 rounded-xl border border-gray-800 bg-gray-900 p-1.5">
          {(
            [
              { id: 'room', label: 'Room Booking', icon: BedDouble },
              { id: 'hall', label: 'Hall Booking', icon: Building },
              { id: 'both', label: 'Both', icon: Check },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setBookingType(id)}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
                bookingType === id
                  ? 'bg-purple-600 text-white shadow'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dates */}
      <div className="grid gap-4 rounded-2xl border border-gray-800 bg-gray-900 p-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-gray-400">
            Check-in Date
          </label>
          <input
            type="date"
            value={checkInDate}
            onChange={(e) => setCheckInDate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-medium uppercase tracking-wide text-gray-400">
            Check-out Date
          </label>
          <input
            type="date"
            value={checkOutDate}
            onChange={(e) => setCheckOutDate(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white focus:border-purple-500 focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Room Selection */}
      {(bookingType === 'room' || bookingType === 'both') && (
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
            <BedDouble className="h-5 w-5 text-purple-400" />
            <span>Choose Your Room</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {ROOMS.map((room) => {
              const isSelected = selectedRoom?.id === room.id;
              return (
                <div
                  key={room.id}
                  className={`overflow-hidden rounded-2xl border bg-gray-900 transition ${
                    isSelected ? 'border-purple-500 ring-2 ring-purple-500/40' : 'border-gray-800'
                  }`}
                >
                  <img src={room.image} alt={room.type} className="h-44 w-full object-cover" />
                  <div className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-white">{room.type}</h3>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        {room.total} Available
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {room.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-md bg-gray-800 px-2 py-0.5 text-xs text-gray-300"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-purple-400">
                        ₹{room.price.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-gray-400">/night</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedRoom(isSelected ? null : room)}
                        className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-purple-600 text-white hover:bg-purple-500'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Select Room'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Hall Selection */}
      {(bookingType === 'hall' || bookingType === 'both') && (
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
            <Building className="h-5 w-5 text-purple-400" />
            <span>Choose Your Hall</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {HALLS.map((hall) => {
              const isSelected = selectedHall?.id === hall.id;
              return (
                <div
                  key={hall.id}
                  className={`overflow-hidden rounded-2xl border bg-gray-900 transition ${
                    isSelected ? 'border-purple-500 ring-2 ring-purple-500/40' : 'border-gray-800'
                  }`}
                >
                  <img src={hall.image} alt={hall.type} className="h-44 w-full object-cover" />
                  <div className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-white">{hall.type}</h3>
                      <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                        {hall.total} Available
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {hall.features.map((f) => (
                        <span
                          key={f}
                          className="rounded-md bg-gray-800 px-2 py-0.5 text-xs text-gray-300"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-lg font-bold text-purple-400">
                        ₹{hall.price.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-gray-400">/event</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedHall(isSelected ? null : hall)}
                        className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
                          isSelected
                            ? 'bg-emerald-600 text-white'
                            : 'bg-purple-600 text-white hover:bg-purple-500'
                        }`}
                      >
                        {isSelected ? 'Selected' : 'Select Hall'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Food Items */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
          <UtensilsCrossed className="h-5 w-5 text-purple-400" />
          <span>Add Food Items</span>
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {FOOD_ITEMS.map((item) => {
            const qty = foodQty[item.foodId] || 0;
            return (
              <div
                key={item.foodId}
                className="flex items-center justify-between rounded-xl border border-gray-800 bg-gray-900 px-5 py-3.5"
              >
                <div>
                  <div className="font-medium text-white">{item.name}</div>
                  <div className="text-xs text-gray-400">₹{item.price}</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateFood(item.foodId, -1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-600/20 text-rose-400 hover:bg-rose-600/30"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-semibold text-white">{qty}</span>
                  <button
                    type="button"
                    onClick={() => updateFood(item.foodId, 1)}
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Summary & Proceed */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 text-center">
        <div className="text-sm text-gray-400">
          {selectedRoom && bookingType !== 'hall' ? `${nights} night(s) × ₹${selectedRoom.price.toLocaleString('en-IN')}` : 'Select options above'}
        </div>
        <div className="mt-1 text-2xl font-bold text-white">
          Total: <span className="text-purple-400">₹{totalAmount.toLocaleString('en-IN')}</span>
        </div>
        <button
          type="button"
          onClick={handleProceed}
          className="mt-4 w-full max-w-md rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-sm font-semibold text-white transition hover:from-purple-500 hover:to-indigo-500"
        >
          Proceed to Payment
        </button>
      </div>

      {/* Simulated Payment Modal */}
      {showPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Confirm &amp; Pay</h3>
            <p className="mt-1 text-sm text-gray-400">
              Simulated checkout for your Grand Hotel reservation.
            </p>
            <div className="mt-4 space-y-2 rounded-xl bg-gray-950 p-4 text-sm">
              {selectedRoom && bookingType !== 'hall' && (
                <div className="flex justify-between">
                  <span className="text-gray-400">{selectedRoom.type} ({nights}n)</span>
                  <span className="text-white">₹{(selectedRoom.price * nights).toLocaleString('en-IN')}</span>
                </div>
              )}
              {selectedHall && bookingType !== 'room' && (
                <div className="flex justify-between">
                  <span className="text-gray-400">{selectedHall.type}</span>
                  <span className="text-white">₹{selectedHall.price.toLocaleString('en-IN')}</span>
                </div>
              )}
              {foodOrders.length > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Food Items ({foodOrders.reduce((s, f) => s + f.quantity, 0)})</span>
                  <span className="text-white">
                    ₹{foodOrders.reduce((s, f) => s + f.price * f.quantity, 0).toLocaleString('en-IN')}
                  </span>
                </div>
              )}
              <div className="flex justify-between border-t border-gray-800 pt-2 font-bold">
                <span className="text-white">Total</span>
                <span className="text-purple-400">₹{totalAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowPayment(false)}
                className="flex-1 rounded-xl border border-gray-700 py-2.5 text-sm font-medium text-gray-300 hover:bg-gray-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmBooking}
                className="flex-1 rounded-xl bg-purple-600 py-2.5 text-sm font-semibold text-white hover:bg-purple-500 disabled:opacity-50"
              >
                {submitting ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
