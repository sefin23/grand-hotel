import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BedDouble, CalendarCheck, Users, UtensilsCrossed } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Banner */}
      <section className="relative mx-auto mt-6 max-w-7xl overflow-hidden rounded-2xl border border-gray-800 bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1600&q=80"
          alt="Grand Hotel Luxury Suite"
          className="h-[380px] w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-t from-gray-950/90 via-gray-950/50 to-transparent px-6 text-center">
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Your Perfect Stay, Every Time.
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-gray-300 sm:text-base">
            Discover exquisite rooms, state-of-the-art auditoriums, and seamless booking experiences with Grand Hotel.
          </p>
          <Link
            to="/book"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:from-purple-500 hover:to-indigo-500"
          >
            <CalendarCheck className="h-4 w-4" />
            <span>Book Your Experience</span>
          </Link>
        </div>
      </section>

      {/* Why Choose Grand Hotel */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8">
          <h2 className="text-center text-2xl font-bold text-white">Why Choose Grand Hotel?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-gray-800 bg-gray-950/80 p-6 text-center">
              <BedDouble className="mx-auto h-8 w-8 text-purple-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">Luxurious Rooms</h3>
              <p className="mt-2 text-sm text-gray-400">
                From cozy singles to spacious family suites, find the perfect room for your comfort.
              </p>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-950/80 p-6 text-center">
              <Users className="mx-auto h-8 w-8 text-purple-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">Versatile Venues</h3>
              <p className="mt-2 text-sm text-gray-400">
                Book auditoriums and conference rooms for events of any scale.
              </p>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-950/80 p-6 text-center">
              <UtensilsCrossed className="mx-auto h-8 w-8 text-purple-400" />
              <h3 className="mt-4 text-lg font-semibold text-white">Gourmet Dining</h3>
              <p className="mt-2 text-sm text-gray-400">
                Enhance your booking with delicious food options tailored to your taste.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-10 text-center text-white shadow-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to Book Your Stay?</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/90">
            Experience the future of hospitality. Secure your booking today and enjoy exclusive benefits.
          </p>
          <Link
            to="/book"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-purple-700 transition hover:bg-gray-100"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
