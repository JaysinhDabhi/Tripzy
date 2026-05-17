import { create } from 'zustand';
import { CityData } from '../data/cities';
import { DayPlan } from '../agents/antiGravity/engines/itineraryEngine';
import { ScoredHotel } from '../agents/antiGravity/engines/recommendationEngine';
import { UserInfo } from '../firebase/config';

interface TripState {
  // Search & Selection
  searchQuery: string;
  selectedDestination: CityData | null;
  setSearchQuery: (query: string) => void;
  setSelectedDestination: (dest: CityData | null) => void;

  // Preferences
  budget: number;
  guests: number;
  days: number;
  setBudget: (budget: number) => void;
  setGuests: (guests: number) => void;
  setDays: (days: number) => void;

  // Recommendations & Engine Results
  destinationImages: string[];
  setDestinationImages: (images: string[]) => void;
  recommendedHotels: ScoredHotel[];
  setRecommendedHotels: (hotels: ScoredHotel[]) => void;
  itinerary: DayPlan[];
  setItinerary: (itinerary: DayPlan[]) => void;

  // Booking Flow
  selectedHotel: ScoredHotel | null;
  setSelectedHotel: (hotel: ScoredHotel | null) => void;

  // Auth
  user: UserInfo | null;
  setUser: (user: UserInfo | null) => void;

  // Agent Console Logs
  agentLogs: string[];
  addAgentLog: (log: string) => void;
  clearAgentLogs: () => void;
}

export const useTripStore = create<TripState>((set) => ({
  searchQuery: '',
  selectedDestination: null,
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedDestination: (dest) => set({ selectedDestination: dest }),

  budget: 15000,
  guests: 2,
  days: 3,
  setBudget: (budget) => set({ budget }),
  setGuests: (guests) => set({ guests }),
  setDays: (days) => set({ days }),

  destinationImages: [],
  setDestinationImages: (images) => set({ destinationImages: images }),
  recommendedHotels: [],
  setRecommendedHotels: (hotels) => set({ recommendedHotels: hotels }),
  itinerary: [],
  setItinerary: (itinerary) => set({ itinerary }),

  selectedHotel: null,
  setSelectedHotel: (hotel) => set({ selectedHotel: hotel }),

  user: null,
  setUser: (user) => set({ user }),

  agentLogs: [],
  addAgentLog: (log) => set((state) => ({ agentLogs: [...state.agentLogs, log] })),
  clearAgentLogs: () => set({ agentLogs: [] }),
}));
