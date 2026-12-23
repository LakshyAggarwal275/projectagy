import { create } from 'zustand';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  community: string;
  zone_id: string;
  trust_score: number;
  help_credits: number;
  verification_status: {
    phone: boolean;
    community: boolean;
    identity: boolean;
  };
  isAvailable: boolean;
  availabilityEndTime: Date | null;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: Partial<User>) => void;
  logout: () => void;
  setAvailability: (isAvailable: boolean) => void;
  initializeDemo: () => void;
  addHelpCredits: (amount: number) => void;
  incrementTrustScore: (amount: number) => void;
}

const DEMO_USER: User = {
  id: 'user-1',
  name: 'Rahul Dhaka',
  email: 'rahul@example.com',
  phone: '+91 9876543210',
  community: 'Campus Zone',
  zone_id: 'zone-1',
  trust_score: 4.8,
  help_credits: 120,
  verification_status: {
    phone: true,
    community: true,
    identity: true
  },
  isAvailable: false,
  availabilityEndTime: null
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  
  login: (userData) => {
    set({ user: { ...DEMO_USER, ...userData }, isAuthenticated: true });
  },
  
  logout: () => set({ user: null, isAuthenticated: false }),
  
  setAvailability: (isAvailable) => set((state) => {
    if (!state.user) return state;
    
    // Set availability for 20 minutes from now
    const endTime = isAvailable ? new Date(Date.now() + 20 * 60 * 1000) : null;
    
    return {
      user: {
        ...state.user,
        isAvailable,
        availabilityEndTime: endTime
      }
    };
  }),

  initializeDemo: () => {
    // Automatically log in for demo purposes
    set({ user: DEMO_USER, isAuthenticated: true });
  },
  
  addHelpCredits: (amount) => set((state) => ({
    user: state.user ? { ...state.user, help_credits: state.user.help_credits + amount } : null
  })),
  
  incrementTrustScore: (amount) => set((state) => {
    if (!state.user) return state;
    const newScore = Math.min(5.0, Number((state.user.trust_score + amount).toFixed(1)));
    return { user: { ...state.user, trust_score: newScore } };
  })
}));
