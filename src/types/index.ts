export type ServiceCategory = 
  | 'event-management'
  | 'sound-system'
  | 'stage-lighting'
  | 'screens-projector'
  | 'electrical'
  | 'air-conditioning'
  | 'technical-support';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategory;
  categoryName: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  priceStarting: number;
  unit: string;
  image: string;
  popular?: boolean;
  badge?: string;
}

export type BookingStatus = 'Pending Review' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string; // e.g. "OJ-8492"
  customerName: string;
  email: string;
  phone: string;
  company?: string;
  services: {
    id: string;
    name: string;
    category: ServiceCategory;
  }[];
  eventType: string;
  venueLocation: string;
  eventDate: string;
  durationDays: number;
  customRequirements?: string;
  estimatedCost: number;
  status: BookingStatus;
  createdAt: string;
  assignedEngineer?: string;
}

export type MeetingType = 'Phone Call' | 'Video Consultation' | 'On-Site Assessment';
export type AppointmentStatus = 'Scheduled' | 'Pending' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string; // e.g. "APT-1940"
  customerName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTimeSlot: string; // e.g. "10:00 AM - 11:00 AM"
  meetingType: MeetingType;
  topic: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceCategory?: string;
  message: string;
  createdAt: string;
}
