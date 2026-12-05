import React, { createContext, useContext, useState, useEffect } from 'react';
import { Destination, Trip, AppTab, UserProfile, Division } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { authService, GUEST_USER_PROFILE } from '../services/authService';

interface AppContextType {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  selectedDestination: Destination | null;
  setSelectedDestination: (dest: Destination | null) => void;
  savedDestinationIds: string[];
  toggleSaveDestination: (id: string) => void;
  isDestinationSaved: (id: string) => boolean;
  trips: Trip[];
  activeTripId: string | null;
  setActiveTripId: (id: string | null) => void;
  createTrip: (tripData: Omit<Trip, 'id' | 'createdAt'>) => Trip;
  updateTrip: (trip: Trip) => void;
  deleteTrip: (id: string) => void;
  addDestinationToTrip: (tripId: string, destinationId: string) => void;
  showOnboarding: boolean;
  dismissOnboarding: () => void;
  reopenOnboarding: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedDivision: string;
  setSelectedDivision: (div: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  // User Profile & Authentication
  userProfile: UserProfile;
  loginUser: (profile: Partial<UserProfile>) => void;
  logoutUser: () => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  toggleVisitedDivision: (division: Division) => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  // Short Video Reel
  activeVideoReelDest: Destination | null;
  setActiveVideoReelDest: (dest: Destination | null) => void;
  // Safe Travel & Weather Modal
  isWeatherModalOpen: boolean;
  setIsWeatherModalOpen: (open: boolean) => void;
}



const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<AppTab>('explore');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  
  // Persisted Saved Destinations (Clean user-defined bookmark list, starts empty)
  const [savedDestinationIds, setSavedDestinationIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('toca_saved_destinations_v4');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persisted Trips (Clean user-defined itineraries, starts empty until user creates one)
  const [trips, setTrips] = useState<Trip[]>(() => {
    try {
      const stored = localStorage.getItem('toca_trips_v4');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [activeTripId, setActiveTripId] = useState<string | null>(trips[0]?.id || null);

  // User Profile & Auth
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    return authService.getCurrentUser();
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [activeVideoReelDest, setActiveVideoReelDest] = useState<Destination | null>(null);

  // Safe Travel & Weather Modal
  const [isWeatherModalOpen, setIsWeatherModalOpen] = useState(false);

  // Onboarding
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    return localStorage.getItem('toca_onboarding_done') !== 'true';
  });

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDivision, setSelectedDivision] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('toca_saved_destinations_v4', JSON.stringify(savedDestinationIds));
  }, [savedDestinationIds]);

  useEffect(() => {
    localStorage.setItem('toca_trips_v4', JSON.stringify(trips));
  }, [trips]);

  useEffect(() => {
    authService.setCurrentUser(userProfile);
  }, [userProfile]);



  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const loginUser = (profileData: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const merged: UserProfile = {
        ...prev,
        ...profileData,
        isLoggedIn: true,
      };
      authService.setCurrentUser(merged);
      if (merged.id) {
        authService.updateAccount(merged.id, merged);
      }
      return merged;
    });
    setIsLoginModalOpen(false);
    showToast(`Welcome back, ${profileData.name || 'Traveler'}! ✓`);
  };

  const logoutUser = () => {
    const guest = authService.logout();
    setUserProfile(guest);
    showToast('Signed out. Continuing in Guest mode.');
  };

  const updateUserProfile = (updated: Partial<UserProfile>) => {
    setUserProfile((prev) => {
      const merged: UserProfile = {
        ...prev,
        ...updated,
      };
      authService.setCurrentUser(merged);
      if (merged.id) {
        authService.updateAccount(merged.id, merged);
      }
      return merged;
    });
    showToast('Profile updated successfully ✓');
  };

  const toggleVisitedDivision = (division: Division) => {
    setUserProfile((prev) => {
      const alreadyVisited = prev.visitedDivisions.includes(division);
      const nextVisited = alreadyVisited
        ? prev.visitedDivisions.filter((d) => d !== division)
        : [...prev.visitedDivisions, division];
      
      showToast(alreadyVisited ? `Removed ${division} from visited list` : `Marked ${division} as visited! 🎉`);
      return {
        ...prev,
        visitedDivisions: nextVisited,
      };
    });
  };

  const toggleSaveDestination = (id: string) => {
    setSavedDestinationIds((prev) => {
      const isSaved = prev.includes(id);
      if (isSaved) {
        showToast('Destination removed from saved bookmarks');
        return prev.filter((item) => item !== id);
      } else {
        showToast('Saved to your collection & offline cache');
        return [...prev, id];
      }
    });
  };

  const isDestinationSaved = (id: string) => savedDestinationIds.includes(id);

  const createTrip = (tripData: Omit<Trip, 'id' | 'createdAt'>): Trip => {
    const newTrip: Trip = {
      ...tripData,
      id: `trip-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setTrips((prev) => [newTrip, ...prev]);
    setActiveTripId(newTrip.id);
    showToast('New trip itinerary created');
    return newTrip;
  };

  const updateTrip = (updated: Trip) => {
    setTrips((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    showToast('Trip itinerary updated');
  };

  const deleteTrip = (id: string) => {
    setTrips((prev) => prev.filter((t) => t.id !== id));
    if (activeTripId === id) {
      setActiveTripId(trips.find((t) => t.id !== id)?.id || null);
    }
    showToast('Trip deleted');
  };

  const addDestinationToTrip = (tripId: string, destinationId: string) => {
    const targetTrip = trips.find((t) => t.id === tripId);
    if (!targetTrip) return;

    const dest = DESTINATIONS.find((d) => d.id === destinationId);
    if (!dest) return;

    const updatedDestinationIds = Array.from(new Set([...targetTrip.destinationIds, destinationId]));
    
    // Add a stop to the last day or create Day 1
    const lastDayIndex = targetTrip.days.length - 1;
    const newStop = {
      id: `stop-${Date.now()}`,
      destinationId,
      title_en: `Explore ${dest.name_en}`,
      title_bn: `${dest.name_bn} পরিদর্শন`,
      timeSlot: '02:00 PM – 05:00 PM',
      notes: dest.short_description_en,
      estimatedCostBDT: Math.round(dest.budget_min_bdt * 0.4),
    };

    let updatedDays = [...targetTrip.days];
    if (updatedDays.length === 0) {
      updatedDays = [{
        dayNumber: 1,
        title_en: `Day 1: ${dest.district_en}`,
        title_bn: `১ম দিন: ${dest.district_bn}`,
        stops: [newStop],
      }];
    } else {
      updatedDays[lastDayIndex] = {
        ...updatedDays[lastDayIndex],
        stops: [...updatedDays[lastDayIndex].stops, newStop],
      };
    }

    const newActivitiesCost = targetTrip.budget.activitiesBDT + newStop.estimatedCostBDT;
    const newTotal = targetTrip.budget.transportBDT + targetTrip.budget.lodgingBDT + targetTrip.budget.foodBDT + newActivitiesCost;

    const updatedTrip: Trip = {
      ...targetTrip,
      destinationIds: updatedDestinationIds,
      days: updatedDays,
      budget: {
        ...targetTrip.budget,
        activitiesBDT: newActivitiesCost,
        totalBDT: newTotal,
      },
    };

    updateTrip(updatedTrip);
    showToast(`Added ${dest.name_en} to ${targetTrip.title}`);
  };

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    localStorage.setItem('toca_onboarding_done', 'true');
  };

  const reopenOnboarding = () => {
    setShowOnboarding(true);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        selectedDestination,
        setSelectedDestination,
        savedDestinationIds,
        toggleSaveDestination,
        isDestinationSaved,
        trips,
        activeTripId,
        setActiveTripId,
        createTrip,
        updateTrip,
        deleteTrip,
        addDestinationToTrip,
        showOnboarding,
        dismissOnboarding,
        reopenOnboarding,
        toast,
        showToast,
        searchQuery,
        setSearchQuery,
        selectedDivision,
        setSelectedDivision,
        selectedCategory,
        setSelectedCategory,
        userProfile,
        loginUser,
        logoutUser,
        updateUserProfile,
        toggleVisitedDivision,
        isLoginModalOpen,
        setIsLoginModalOpen,
        activeVideoReelDest,
        setActiveVideoReelDest,
        isWeatherModalOpen,
        setIsWeatherModalOpen,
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
