
export enum AppView {
  WELCOME = 'WELCOME',
  HOME = 'HOME',
  BOOKING = 'BOOKING',
  QUEUE = 'QUEUE',
  FEED = 'FEED',
  LOYALTY = 'LOYALTY',
  PROFILE = 'PROFILE',
  OWNER_DASHBOARD = 'OWNER_DASHBOARD',
  TEAM = 'TEAM',
  FINANCIAL = 'FINANCIAL',
}

export enum UserType {
  CLIENT = 'client',
  OWNER = 'owner',
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: UserType;
  avatar: string;
  loyaltyPoints: number;
  totalBookings: number;
  memberSince: string;
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // minutes
  description: string;
  emoji: string;
  popular: boolean;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  totalReviews: number;
  avatar: string;
  instagram: string;
  favoriteStyles: string[];
  available: boolean;
  queueCount: number;
  waitTime: number; // minutes
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  clientId: string;
  barberId: string;
  barberName: string;
  barberAvatar: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  queuePosition?: number;
  estimatedWait?: number;
}

export interface CutPost {
  id: string;
  barberId: string;
  barberName: string;
  barberAvatar: string;
  gradientFrom: string;
  gradientTo: string;
  style: string;
  description: string;
  likes: number;
  liked: boolean;
  serviceId: string;
  serviceName: string;
  postedAt: string;
  tags: string[];
}

export interface LoyaltyReward {
  id: string;
  title: string;
  description: string;
  pointsCost: number;
  emoji: string;
  category: 'discount' | 'service' | 'vip' | 'product';
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  bookingsToday: number;
  bookingsMonth: number;
  revenue: number;
  rating: number;
  commission: number; // percentage
  available: boolean;
}

export interface WeeklyRevenue {
  day: string;
  income: number;
  bookings: number;
}

export interface BookingStep {
  step: 1 | 2 | 3;
  selectedService: Service | null;
  selectedBarber: Barber | null;
  selectedDate: string;
  selectedTime: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: 'booking' | 'promo' | 'loyalty' | 'queue';
}
