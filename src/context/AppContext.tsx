import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ServiceItem, Booking, Appointment, ContactInquiry, ServiceCategory, BookingStatus, AppointmentStatus } from '../types';
import { INITIAL_SERVICES, INITIAL_BOOKINGS, INITIAL_APPOINTMENTS } from '../data/initialData';
import { api, authStorage } from '../services/api';

interface AppContextType {
  services: ServiceItem[];
  bookings: Booking[];
  appointments: Appointment[];
  inquiries: ContactInquiry[];
  activeCategory: ServiceCategory | 'all';
  searchQuery: string;
  isAdmin: boolean;
  isBackendConnected: boolean;
  
  // Active Tab & Selection State
  activeTab: 'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin' | 'service-detail';
  selectedServiceForBooking: ServiceItem | null;
  selectedServiceForDetail: ServiceItem | null;
  
  // Handlers
  setActiveCategory: (cat: ServiceCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: 'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin' | 'service-detail') => void;
  setIsAdmin: (val: boolean) => void;
  
  openBookingWizardWithService: (service?: ServiceItem) => void;
  openServiceDetailPage: (service: ServiceItem) => void;
  openAppointmentModal: () => void;
  
  addBooking: (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  updateBookingStatus: (id: string, status: BookingStatus, engineer?: string) => void;
  
  addAppointment: (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>) => Appointment;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  
  addInquiry: (inquiryData: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;
  
  // Lookups
  findBookingById: (id: string) => Booking | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_BOOKINGS_KEY = 'oj_promotions_bookings_v1';
const LOCAL_APPOINTMENTS_KEY = 'oj_promotions_appointments_v1';
const LOCAL_INQUIRIES_KEY = 'oj_promotions_inquiries_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [services, setServices] = useState<ServiceItem[]>(INITIAL_SERVICES);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem(LOCAL_BOOKINGS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem(LOCAL_APPOINTMENTS_KEY);
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem(LOCAL_INQUIRIES_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin' | 'service-detail'>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<ServiceItem | null>(null);
  const [selectedServiceForDetail, setSelectedServiceForDetail] = useState<ServiceItem | null>(null);

  // Fetch initial data from Java backend if logged in as admin or has JWT token
  useEffect(() => {
    const initBackendSync = async () => {
      const token = authStorage.getToken();
      if (!token && !isAdmin) return;

      const backendBookings = await api.getBookings();
      if (backendBookings) {
        setBookings(backendBookings);
        setIsBackendConnected(true);
      }
      const backendAppointments = await api.getAppointments();
      if (backendAppointments) {
        setAppointments(backendAppointments);
      }
    };
    initBackendSync();
  }, [isAdmin]);

  // Sync to local storage as fallback
  useEffect(() => {
    localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(LOCAL_APPOINTMENTS_KEY, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(inquiries));
  }, [inquiries]);

  // Ensure view starts from top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const openBookingWizardWithService = (service?: ServiceItem) => {
    if (service) {
      setSelectedServiceForBooking(service);
    } else {
      setSelectedServiceForBooking(null);
    }
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openServiceDetailPage = (service: ServiceItem) => {
    setSelectedServiceForDetail(service);
    setActiveTab('service-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAppointmentModal = () => {
    setActiveTab('appointments');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const fallbackBooking: Booking = {
      ...bookingData,
      id: `OJ-${randomNum}`,
      status: 'Pending Review',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    // Async push to Java MySQL Backend
    api.createBooking(bookingData).then((remoteBooking) => {
      if (remoteBooking) {
        setBookings(prev => [remoteBooking, ...prev.filter(b => b.id !== fallbackBooking.id)]);
      }
    });

    setBookings(prev => [fallbackBooking, ...prev]);
    return fallbackBooking;
  };

  const updateBookingStatus = (id: string, status: BookingStatus, engineer?: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === id) {
        return {
          ...b,
          status,
          ...(engineer !== undefined ? { assignedEngineer: engineer } : {})
        };
      }
      return b;
    }));

    api.updateBookingStatus(id, status, engineer);
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const fallbackAppointment: Appointment = {
      ...appointmentData,
      id: `APT-${randomNum}`,
      status: 'Scheduled',
      createdAt: new Date().toISOString().split('T')[0]
    };

    api.createAppointment(appointmentData).then((remoteApt) => {
      if (remoteApt) {
        setAppointments(prev => [remoteApt, ...prev.filter(a => a.id !== fallbackAppointment.id)]);
      }
    });

    setAppointments(prev => [fallbackAppointment, ...prev]);
    return fallbackAppointment;
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const addInquiry = (inquiryData: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
    const newInquiry: ContactInquiry = {
      ...inquiryData,
      id: `INQ-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setInquiries(prev => [newInquiry, ...prev]);
    api.sendInquiry(inquiryData);
  };

  const findBookingById = (id: string): Booking | undefined => {
    const cleanId = id.trim().toUpperCase();
    return bookings.find(b => b.id.toUpperCase() === cleanId || b.email.toLowerCase() === cleanId.toLowerCase());
  };

  return (
    <AppContext.Provider
      value={{
        services,
        bookings,
        appointments,
        inquiries,
        activeCategory,
        searchQuery,
        isAdmin,
        isBackendConnected,
        activeTab,
        selectedServiceForBooking,
        selectedServiceForDetail,
        setActiveCategory,
        setSearchQuery,
        setActiveTab,
        setIsAdmin,
        openBookingWizardWithService,
        openServiceDetailPage,
        openAppointmentModal,
        addBooking,
        updateBookingStatus,
        addAppointment,
        updateAppointmentStatus,
        addInquiry,
        findBookingById
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
