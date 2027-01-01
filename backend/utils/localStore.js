import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

function ensureDefaultAdmin(db) {
  const hasAdmin = db.users.some((u) => u.role === 'admin');
  if (!hasAdmin) {
    db.users.push({
      _id: crypto.randomUUID(),
      name: 'Admin',
      email: 'admin@grandhotel.com',
      password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10),
      role: 'admin',
      createdAt: new Date().toISOString(),
    });
    return true;
  }
  return false;
}

function readDb() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = { users: [], bookings: [] };
    ensureDefaultAdmin(initial);
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  if (ensureDefaultAdmin(db)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  }
  return db;
}

function writeDb(db) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

export const localStore = {
  findUserByEmail(email) {
    const db = readDb();
    return db.users.find((u) => u.email === email.toLowerCase().trim()) || null;
  },

  findUserById(id) {
    const db = readDb();
    return db.users.find((u) => u._id === id) || null;
  },

  createUser({ name, email, password, role = 'user' }) {
    const db = readDb();
    const user = {
      _id: crypto.randomUUID(),
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      role,
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
    writeDb(db);
    return user;
  },

  createBooking(data) {
    const db = readDb();
    const now = new Date().toISOString();
    const booking = {
      _id: crypto.randomUUID(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    db.bookings.push(booking);
    writeDb(db);
    return booking;
  },

  findBookingsByUser(userId) {
    const db = readDb();
    return db.bookings
      .filter((b) => b.user === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  findAllBookings() {
    const db = readDb();
    return db.bookings
      .map((b) => {
        const u = db.users.find((usr) => usr._id === b.user);
        return {
          ...b,
          user: u ? { _id: u._id, name: u.name, email: u.email } : b.user,
        };
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  updateBookingStatus(id, status) {
    const db = readDb();
    const idx = db.bookings.findIndex((b) => b._id === id);
    if (idx === -1) return null;
    db.bookings[idx].status = status;
    db.bookings[idx].updatedAt = new Date().toISOString();
    writeDb(db);
    return db.bookings[idx];
  },

  findBookingsInRange(startDate, endDate) {
    const db = readDb();
    return db.bookings.filter((b) => {
      const created = new Date(b.createdAt);
      return created >= startDate && created < endDate;
    });
  },
};
