import express from 'express';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import { authenticateToken, requireAdmin } from '../controllers/auth.js';
import { localStore } from '../utils/localStore.js';

const router = express.Router();

// Create booking
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { room, hall, checkInDate, checkOutDate, foodOrders = [], totalAmount, bookingType } = req.body;

    if (!['room', 'hall', 'both'].includes(bookingType)) {
      return res.status(400).json({ message: 'Invalid bookingType' });
    }
    if (typeof totalAmount !== 'number' || totalAmount < 0) {
      return res.status(400).json({ message: 'Invalid totalAmount' });
    }

    const bookingData = {
      user: req.userId,
      room: room || undefined,
      hall: hall || undefined,
      checkInDate: checkInDate ? new Date(checkInDate) : undefined,
      checkOutDate: checkOutDate ? new Date(checkOutDate) : undefined,
      foodOrders: Array.isArray(foodOrders) ? foodOrders : [],
      totalAmount,
      status: 'Pending',
      bookingType
    };

    if (mongoose.connection.readyState !== 1) {
      const booking = localStore.createBooking(bookingData);
      return res.status(201).json(booking);
    }

    const booking = new Booking(bookingData);
    await booking.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's bookings
router.get('/my-bookings', authenticateToken, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(localStore.findBookingsByUser(req.userId));
    }
    const bookings = await Booking.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all bookings (admin only)
router.get('/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json(localStore.findAllBookings());
    }
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update booking status (admin only)
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['Pending', 'Confirmed', 'Cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }
    if (mongoose.connection.readyState !== 1) {
      const booking = localStore.updateBookingStatus(req.params.id, status);
      if (!booking) {
        return res.status(404).json({ message: 'Booking not found' });
      }
      return res.json(booking);
    }
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

export default router;