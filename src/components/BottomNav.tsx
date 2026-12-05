import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { AppTab } from '../types';
import { Compass, Map, Calendar, Bookmark, ShieldCheck } from 'lucide-react';

interface BottomNavProps {
  isContainedInFrame?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ isContainedInFrame = false }) => {
  const { t } = useLanguage();
  const { activeTab, setActiveTab, savedDestinationIds, trips } = useApp();

  const tabs: {
    id: AppTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badgeCount?: number;
  }[] = [
    { id: 'explore', label: t.nav.explore, icon: Compass },
    { id: 'map', label: t.nav.map, icon: Map },
    { id: 'trips', label: t.nav.trips, icon: Calendar, badgeCount: trips.length },
    { id: 'saved', label: t.nav.saved, icon: Bookmark, badgeCount: savedDestinationIds.length },
    { id: 'profile', label: t.nav.profile, icon: ShieldCheck },
  ];

  return (
    <nav
      className={`${
        isContainedInFrame
          ? 'sticky bottom-0 left-0 right-0 z-40'
          : 'fixed bottom-0 left-0 right-0 z-40 md:hidden'
      } bg-[#F8F6F0]/95 backdrop-blur-xl border-t border-[#E8E3D7] select-none shadow-lg shadow-[#1D2A22]/5 px-2`}
      aria-label="Bottom Navigation"
    >
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center min-h-[48px] py-1 transition-all relative cursor-pointer active:scale-95 ${
                isActive ? 'text-[#2A523D]' : 'text-[#6B7B71] hover:text-[#1D2A22]'
              }`}
            >
              <div className="relative">
                <div
                  className={`p-1.5 rounded-2xl transition-all ${
                    isActive
                      ? 'bg-[#E5EDE7] text-[#2A523D]'
                      : 'bg-transparent text-[#6B7B71]'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 transition-transform ${
                      isActive ? 'scale-105 stroke-[2.2]' : 'stroke-[1.8]'
                    }`}
                  />
                </div>
                {tab.badgeCount !== undefined && tab.badgeCount > 0 && (
                  <span className="absolute -top-1 -right-1 px-1.5 min-w-[15px] h-[15px] text-[9px] font-mono font-bold bg-[#C86B4F] text-white rounded-full flex items-center justify-center shadow-xs">
                    {tab.badgeCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] tracking-tight mt-0.5 truncate max-w-[64px] transition-colors ${
                  isActive ? 'font-bold text-[#2A523D]' : 'font-medium text-[#6B7B71]'
                }`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute bottom-1 w-1 h-1 rounded-full bg-[#2A523D]" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
