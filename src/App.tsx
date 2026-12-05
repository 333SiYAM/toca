import React from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AppProvider, useApp } from './context/AppContext';
import { TopNav } from './components/TopNav';
import { BottomNav } from './components/BottomNav';
import { OnboardingModal } from './components/OnboardingModal';
import { DestinationDetailModal } from './components/DestinationDetailModal';
import { LoginModal } from './components/LoginModal';
import { VideoReelModal } from './components/VideoReelModal';
import { WeatherSafetyModal } from './components/WeatherSafetyModal';
import { DESTINATIONS } from './data/destinations';

import { ExploreTab } from './tabs/ExploreTab';
import { MapTab } from './tabs/MapTab';
import { TripsTab } from './tabs/TripsTab';
import { SavedTab } from './tabs/SavedTab';
import { ProfileTab } from './tabs/ProfileTab';

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const { 
    activeTab, 
    selectedDestination, 
    setSelectedDestination, 
    toast,
    activeVideoReelDest,
    setActiveVideoReelDest,
  } = useApp();

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'explore':
        return <ExploreTab />;
      case 'map':
        return <MapTab />;
      case 'trips':
        return <TripsTab />;
      case 'saved':
        return <SavedTab />;
      case 'profile':
        return <ProfileTab />;
      default:
        return <ExploreTab />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#1D2A22] flex flex-col font-sans selection:bg-[#E5EDE7] selection:text-[#2A523D]">
      {/* Toast Notification - Floating soft pill */}
      {toast && (
        <div className="fixed bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#2A523D] text-[#F8F6F0] px-5 py-3 rounded-full shadow-lg shadow-[#2A523D]/15 text-xs sm:text-sm font-medium border border-[#3D6952] animate-slide-up flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#E5EDE7] animate-gentle-pulse" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top App Bar with calm organic view */}
      <TopNav />

      {/* Main Content: Generous whitespace & mindful flow */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        {renderActiveTab()}
      </main>

      {/* Persistent Bottom Tab Bar with soft organic backdrop */}
      <BottomNav />

      {/* Global Onboarding Modal */}
      <OnboardingModal />

      {/* User Login & Registration Modal */}
      <LoginModal />

      {/* Fullscreen Travel Video Reel Player */}
      {activeVideoReelDest && (
        <VideoReelModal
          initialDestination={activeVideoReelDest}
          allDestinations={DESTINATIONS}
          onClose={() => setActiveVideoReelDest(null)}
        />
      )}

      {/* Destination Detail Modal */}
      {selectedDestination && (
        <DestinationDetailModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onOpenVideoReel={(dest) => setActiveVideoReelDest(dest)}
        />
      )}

      {/* Safe Travel & Meteorological Weather Modal */}
      <WeatherSafetyModal />

      {/* Eco-Calm Organic Footer */}
      <footer className="border-t border-[#E8E3D7] bg-[#F3EFE7] py-8 text-xs text-[#6B7B71] mb-16 md:mb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <span className="font-bold text-[#1D2A22] tracking-wide text-sm">TOCA</span>
              <span className="text-[11px] font-medium text-[#2A523D] bg-[#E5EDE7] border border-[#CBD8CE] px-2.5 py-0.5 rounded-full">
                Mindful Travel Bangladesh
              </span>
            </div>
            <p className="text-[12px] text-[#6B7B71] mt-1.5 leading-relaxed">
              Sustainable exploration, heritage preservation & natural sanctuaries of Bangladesh.
            </p>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-[#6B7B71] font-mono">
            <span className="hover:text-[#2A523D] transition-colors">National 999</span>
            <span>·</span>
            <span className="hover:text-[#2A523D] transition-colors">Tourist Police +880 1320-163599</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
