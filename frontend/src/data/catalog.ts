import { FoodItem, HallOption, RoomOption } from '../types';

export const ROOMS: RoomOption[] = [
  {
    id: 'room-single-ac',
    type: 'Single Room (AC)',
    price: 2500,
    total: 10,
    features: ['AC', 'Free WiFi', 'Smart TV'],
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'room-single-non-ac',
    type: 'Single Room (Non-AC)',
    price: 1800,
    total: 8,
    features: ['Non-AC', 'Free WiFi', 'Room Service'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'room-double-ac',
    type: 'Double Room (AC)',
    price: 4000,
    total: 12,
    features: ['AC', 'Free WiFi', 'Smart TV', 'Breakfast Included'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'room-double-non-ac',
    type: 'Double Room (Non-AC)',
    price: 3200,
    total: 10,
    features: ['Non-AC', 'Free WiFi', 'Balcony'],
    image: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'room-family-ac',
    type: 'Family Room (AC)',
    price: 6000,
    total: 6,
    features: ['AC', 'Free WiFi', 'Smart TV', 'Breakfast Included', 'Mini Fridge'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'room-family-non-ac',
    type: 'Family Room (Non-AC)',
    price: 5000,
    total: 5,
    features: ['Non-AC', 'Free WiFi', 'Lounge Area'],
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80',
  },
];

export const HALLS: HallOption[] = [
  {
    id: 'hall-auditorium-100',
    type: 'Auditorium (100 Seats)',
    price: 15000,
    total: 2,
    capacity: 100,
    features: ['AC', 'Projector', 'Sound System', 'Stage'],
    image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hall-auditorium-500',
    type: 'Auditorium (500 Seats)',
    price: 35000,
    total: 1,
    capacity: 500,
    features: ['AC', 'Dolby Audio', 'LED Wall', 'Green Room'],
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hall-auditorium-1000',
    type: 'Auditorium (1000 Seats)',
    price: 60000,
    total: 1,
    capacity: 1000,
    features: ['AC', 'Full Stage Lighting', 'VIP Lounge', 'Valet Parking'],
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hall-conference',
    type: 'Conference Room',
    price: 10000,
    total: 3,
    capacity: 40,
    features: ['AC', 'Video Conferencing', 'High-Speed WiFi', 'Whiteboard'],
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
];

export const FOOD_ITEMS: FoodItem[] = [
  { foodId: 'food-veg-thali', name: 'Vegetarian Thali', price: 350 },
  { foodId: 'food-nonveg-thali', name: 'Non-Vegetarian Thali', price: 450 },
  { foodId: 'food-masala-dosa', name: 'Masala Dosa', price: 200 },
  { foodId: 'food-paneer-butter-masala', name: 'Paneer Butter Masala', price: 450 },
  { foodId: 'food-samosa', name: 'Samosa (2 pcs)', price: 100 },
  { foodId: 'food-chicken-biryani', name: 'Chicken Biryani', price: 350 },
  { foodId: 'food-meals', name: 'Meals', price: 250 },
];
