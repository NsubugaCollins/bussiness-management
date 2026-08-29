import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ServiceItem, Booking, Appointment, ContactInquiry, ServiceCategory, BookingStatus, AppointmentStatus } from '../types';
import { INITIAL_SERVICES, INITIAL_BOOKINGS, INITIAL_APPOINTMENTS } from '../data/initialData';

interface AppContextType {
  services: ServiceItem[];
  bookings: Booking[];
  appointments: Appointment[];
  inquiries: ContactInquiry[];
  activeCategory: ServiceCategory | 'all';
  searchQuery: string;
  isAdmin: boolean;
  
  // Modals & Active Tab State
  activeTab: 'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin';
  selectedServiceForBooking: ServiceItem | null;
  isAppointmentModalOpen: boolean;
  
  // Handlers
  setActiveCategory: (cat: ServiceCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: 'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin') => void;
  setIsAdmin: (val: boolean) => void;
  
  openBookingWizardWithService: (service?: ServiceItem) => void;
  openAppointmentModal: () => void;
  closeAppointmentModal: () => void;
  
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
  const [services] = useState<ServiceItem[]>(INITIAL_SERVICES);
  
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
  const [activeTab, setActiveTab] = useState<'home' | 'services' | 'booking' | 'appointments' | 'tracker' | 'contact' | 'admin'>('home');
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<ServiceItem | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(LOCAL_APPOINTMENTS_KEY, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(inquiries));
  }, [inquiries]);

  const openBookingWizardWithService = (service?: ServiceItem) => {
    if (service) {
      setSelectedServiceForBooking(service);
    } else {
      setSelectedServiceForBooking(null);
    }
    setActiveTab('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAppointmentModal = () => {
    setIsAppointmentModalOpen(true);
  };

  const closeAppointmentModal = () => {
    setIsAppointmentModalOpen(false);
  };

  const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newBooking: Booking = {
      ...bookingData,
      id: `OJ-${randomNum}`,
      status: 'Pending Review',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setBookings(prev => [newBooking, ...prev]);
    return newBooking;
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
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'createdAt' | 'status'>): Appointment => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newAppointment: Appointment = {
      ...appointmentData,
      id: `APT-${randomNum}`,
      status: 'Scheduled',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setAppointments(prev => [newAppointment, ...prev]);
    return newAppointment;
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
        activeTab,
        selectedServiceForBooking,
        isAppointmentModalOpen,
        setActiveCategory,
        setSearchQuery,
        setActiveTab,
        setIsAdmin,
        openBookingWizardWithService,
        openAppointmentModal,
        closeAppointmentModal,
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
