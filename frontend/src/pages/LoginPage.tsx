import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/book');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-12 max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl">
        <div className="flex items-center gap-3 text-2xl font-bold text-white">
          <img src="/logo.jpg" alt="Grand Hotel" className="h-10 w-10 rounded-xl object-cover" />
          <div className="flex items-center gap-2">
            <LogIn className="h-5 w-5 text-amber-400" />
            <h1>Sign In</h1>
          </div>
        </div>
        <p className="mt-1 text-sm text-gray-400">Access your Grand Hotel bookings and account.</p>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-amber-500 py-2.5 text-sm font-semibold text-gray-950 transition hover:bg-amber-500 disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-amber-400 hover:underline">
            Register
          </Link>
        </p>
        <div className="mt-4 rounded-lg border border-gray-800 bg-gray-950 px-3 py-2 text-center text-xs text-gray-400">
          Default Admin: <span className="text-gray-200">admin@grandhotel.com</span> /{' '}
          <span className="text-gray-200">admin123</span>
        </div>
      </div>
    </div>
  );
};
