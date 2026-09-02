import { ServiceItem, Booking, Appointment, ContactInquiry } from '../types';

const API_BASE = 'http://localhost:8081/api';
const TOKEN_KEY = 'oj_promotions_jwt_token';

export const authStorage = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  setToken: (token: string): void => localStorage.setItem(TOKEN_KEY, token),
  removeToken: (): void => localStorage.removeItem(TOKEN_KEY),
};

/** Helper to handle API requests with fallback graceful error handling and JWT header */
async function fetchJson<T>(url: string, options?: RequestInit): Promise<T | null> {
  try {
    const token = authStorage.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options?.headers as Record<string, string> || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${url}`, {
      ...options,
      headers,
    });
    if (!res.ok) {
      console.warn(`API request ${url} returned status ${res.status}`);
      return null;
    }
    return (await res.json()) as T;
  } catch (err) {
    console.warn(`Backend connection to ${API_BASE}${url} failed, using local mode`, err);
    return null;
  }
}

export interface AuthResponse {
  token: string;
  id: number;
  username: string;
  email: string;
  roles: string[];
}

export const api = {
  // Auth
  login: async (username: string, password: string): Promise<AuthResponse | null> => {
    const data = await fetchJson<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    if (data && data.token) {
      authStorage.setToken(data.token);
    }
    return data;
  },

  register: async (username: string, email: string, password: string, role = 'USER'): Promise<boolean> => {
    const res = await fetchJson<any>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password, role }),
    });
    return res !== null;
  },

  getCurrentUser: async (): Promise<AuthResponse | null> => {
    return fetchJson<AuthResponse>('/auth/me');
  },

  logout: () => {
    authStorage.removeToken();
  },

  // Services
  getServices: async (): Promise<ServiceItem[] | null> => {
    return fetchJson<ServiceItem[]>('/services');
  },

  // Bookings
  getBookings: async (): Promise<Booking[] | null> => {
    const data = await fetchJson<any[]>('/bookings');
    if (!data) return null;
    return data.map(b => ({
      id: b.referenceId || `OJ-${b.id}`,
      customerName: b.customerName,
      email: b.email,
      phone: b.phone,
      company: b.company,
      services: b.services || [],
      eventType: b.eventType,
      venueLocation: b.venueLocation,
      eventDate: b.eventDate,
      durationDays: b.durationDays || 1,
      customRequirements: b.customRequirements,
      estimatedCost: b.estimatedCost,
      status: b.status === 'PENDING_REVIEW' ? 'Pending Review' : 
              b.status === 'CONFIRMED' ? 'Confirmed' : 
              b.status === 'IN_PROGRESS' ? 'In Progress' : 
              b.status === 'COMPLETED' ? 'Completed' : 'Cancelled',
      createdAt: b.createdAt ? b.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
      assignedEngineer: b.assignedEngineer
    }));
  },

  createBooking: async (bookingData: any): Promise<Booking | null> => {
    const payload = {
      customerName: bookingData.customerName,
      email: bookingData.email,
      phone: bookingData.phone,
      company: bookingData.company,
      serviceIds: bookingData.services ? bookingData.services.map((s: any) => typeof s.id === 'string' ? parseInt(s.id.replace('srv-', '')) : s.id) : [],
      eventType: bookingData.eventType,
      venueLocation: bookingData.venueLocation,
      eventDate: bookingData.eventDate,
      durationDays: bookingData.durationDays,
      customRequirements: bookingData.customRequirements,
      estimatedCost: bookingData.estimatedCost
    };

    const b = await fetchJson<any>('/bookings', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (!b) return null;
    return {
      id: b.referenceId || `OJ-${b.id}`,
      customerName: b.customerName,
      email: b.email,
      phone: b.phone,
      company: b.company,
      services: b.services || [],
      eventType: b.eventType,
      venueLocation: b.venueLocation,
      eventDate: b.eventDate,
      durationDays: b.durationDays || 1,
      customRequirements: b.customRequirements,
      estimatedCost: b.estimatedCost,
      status: 'Pending Review',
      createdAt: b.createdAt ? b.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
      assignedEngineer: b.assignedEngineer
    };
  },

  updateBookingStatus: async (id: string, status: string, engineer?: string): Promise<boolean> => {
    const statusEnum = status.toUpperCase().replace(/ /g, '_');
    const res = await fetchJson<any>(`/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: statusEnum, assignedEngineer: engineer })
    });
    return res !== null;
  },

  // Appointments
  getAppointments: async (): Promise<Appointment[] | null> => {
    const data = await fetchJson<any[]>('/appointments');
    if (!data) return null;
    return data.map(a => ({
      id: a.referenceId || `APT-${a.id}`,
      customerName: a.customerName,
      email: a.email,
      phone: a.phone,
      preferredDate: a.preferredDate,
      preferredTimeSlot: a.preferredTimeSlot,
      meetingType: a.meetingType === 'PHONE_CALL' ? 'Phone Call' : 
                   a.meetingType === 'VIDEO_CONSULTATION' ? 'Video Consultation' : 'On-Site Assessment',
      topic: a.topic,
      notes: a.notes,
      status: a.status === 'SCHEDULED' ? 'Scheduled' : 
              a.status === 'PENDING' ? 'Pending' : 
              a.status === 'COMPLETED' ? 'Completed' : 'Cancelled',
      createdAt: a.createdAt ? a.createdAt.split('T')[0] : new Date().toISOString().split('T')[0]
    }));
  },

  createAppointment: async (appointmentData: any): Promise<Appointment | null> => {
    const payload = {
      customerName: appointmentData.customerName,
      email: appointmentData.email,
      phone: appointmentData.phone,
      preferredDate: appointmentData.preferredDate,
      preferredTimeSlot: appointmentData.preferredTimeSlot,
      meetingType: appointmentData.meetingType === 'Phone Call' ? 'PHONE_CALL' : 
                   appointmentData.meetingType === 'Video Consultation' ? 'VIDEO_CONSULTATION' : 'ON_SITE_ASSESSMENT',
      topic: appointmentData.topic,
      notes: appointmentData.notes
    };

    const a = await fetchJson<any>('/appointments', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    if (!a) return null;
    return {
      id: a.referenceId || `APT-${a.id}`,
      customerName: a.customerName,
      email: a.email,
      phone: a.phone,
      preferredDate: a.preferredDate,
      preferredTimeSlot: a.preferredTimeSlot,
      meetingType: appointmentData.meetingType,
      topic: a.topic,
      notes: a.notes,
      status: 'Scheduled',
      createdAt: a.createdAt ? a.createdAt.split('T')[0] : new Date().toISOString().split('T')[0]
    };
  },

  // Inquiries
  sendInquiry: async (inquiryData: any): Promise<boolean> => {
    const res = await fetchJson<any>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(inquiryData)
    });
    return res !== null;
  }
};
