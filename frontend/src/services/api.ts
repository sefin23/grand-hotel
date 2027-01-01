import { Booking, DailyReport, MonthlyReport, User } from '../types';

const API_BASE = '/api';

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  async register(name: string, email: string, password: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password }),
    });
    return handleResponse(res);
  },

  async login(email: string, password: string): Promise<{ token: string; user: User }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return handleResponse(res);
  },

  async createBooking(payload: {
    room?: { id: string; type: string; price: number };
    hall?: { id: string; type: string; price: number };
    checkInDate?: string;
    checkOutDate?: string;
    foodOrders: { foodId: string; name: string; quantity: number; price: number }[];
    totalAmount: number;
    bookingType: 'room' | 'hall' | 'both';
  }): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  },

  async getMyBookings(): Promise<Booking[]> {
    const res = await fetch(`${API_BASE}/bookings/my-bookings`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(res);
  },

  async getAllBookings(): Promise<Booking[]> {
    const res = await fetch(`${API_BASE}/bookings/all`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(res);
  },

  async updateBookingStatus(id: string, status: 'Pending' | 'Confirmed' | 'Cancelled'): Promise<Booking> {
    const res = await fetch(`${API_BASE}/bookings/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status }),
    });
    return handleResponse(res);
  },

  async getDailyReport(date: string): Promise<DailyReport> {
    const res = await fetch(`${API_BASE}/reports/daily?date=${encodeURIComponent(date)}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(res);
  },

  async getMonthlyReport(year: number, month: number): Promise<MonthlyReport> {
    const res = await fetch(`${API_BASE}/reports/monthly?year=${year}&month=${month}`, {
      headers: getAuthHeaders(),
    });
    return handleResponse(res);
  },
};
