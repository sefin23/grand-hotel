export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface RoomOption {
  id: string;
  type: string;
  price: number;
  total: number;
  features: string[];
  image: string;
}

export interface HallOption {
  id: string;
  type: string;
  price: number;
  total: number;
  capacity: number;
  features: string[];
  image: string;
}

export interface FoodItem {
  foodId: string;
  name: string;
  price: number;
}

export interface FoodOrder extends FoodItem {
  quantity: number;
}

export interface Booking {
  _id: string;
  user: string | { _id: string; name: string; email: string };
  room?: {
    id: string;
    type: string;
    price: number;
  };
  hall?: {
    id: string;
    type: string;
    price: number;
  };
  checkInDate?: string;
  checkOutDate?: string;
  foodOrders: FoodOrder[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  bookingType: 'room' | 'hall' | 'both';
  createdAt: string;
}

export interface DailyReport {
  totalBookings: number;
  totalRevenue: number;
  roomBookings: number;
  hallBookings: number;
  foodOrdersCount: number;
  topFoodItems: { name: string; count: number }[];
}

export interface MonthlyReport {
  year: number;
  month: number;
  totalBookings: number;
  totalRevenue: number;
  dailyBreakdown: { day: number; revenue: number; bookings: number }[];
}
