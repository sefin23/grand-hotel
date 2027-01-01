import express from 'express';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import { authenticateToken, requireAdmin } from '../controllers/auth.js';
import { localStore } from '../utils/localStore.js';

const router = express.Router();

// Get daily report
router.get('/daily', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const dateParam = req.query.date || new Date().toISOString().split('T')[0];
    const startDate = new Date(dateParam);
    if (Number.isNaN(startDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date parameter' });
    }
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 1);

    const bookings =
      mongoose.connection.readyState === 1
        ? await Booking.find({
            createdAt: {
              $gte: startDate,
              $lt: endDate
            }
          })
        : localStore.findBookingsInRange(startDate, endDate);

    const report = {
      totalBookings: bookings.length,
      totalRevenue: bookings.reduce((sum, booking) => sum + booking.totalAmount, 0),
      roomBookings: bookings.filter(b => b.room?.id || b.bookingType === 'room' || b.bookingType === 'both').length,
      hallBookings: bookings.filter(b => b.hall?.id || b.bookingType === 'hall' || b.bookingType === 'both').length,
      foodOrdersCount: bookings.reduce((sum, booking) => sum + (booking.foodOrders?.length || 0), 0),
      topFoodItems: []
    };

    // Calculate top food items
    const foodCounts = {};
    bookings.forEach(booking => {
      (booking.foodOrders || []).forEach(food => {
        foodCounts[food.name] = (foodCounts[food.name] || 0) + food.quantity;
      });
    });

    report.topFoodItems = Object.entries(foodCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get monthly report
router.get('/monthly', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const now = new Date();
    const year = Number(req.query.year) || now.getFullYear();
    const month = Number(req.query.month) || now.getMonth() + 1;

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const bookings =
      mongoose.connection.readyState === 1
        ? await Booking.find({
            createdAt: { $gte: startDate, $lt: endDate }
          })
        : localStore.findBookingsInRange(startDate, endDate);

    const daysInMonth = new Date(year, month, 0).getDate();
    const dailyBreakdown = Array.from({ length: daysInMonth }, (_, idx) => ({
      day: idx + 1,
      revenue: 0,
      bookings: 0
    }));

    bookings.forEach(b => {
      const dayIndex = new Date(b.createdAt).getDate() - 1;
      if (dailyBreakdown[dayIndex]) {
        dailyBreakdown[dayIndex].revenue += b.totalAmount;
        dailyBreakdown[dayIndex].bookings += 1;
      }
    });

    res.json({
      year,
      month,
      totalBookings: bookings.length,
      totalRevenue: bookings.reduce((sum, b) => sum + b.totalAmount, 0),
      dailyBreakdown
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;