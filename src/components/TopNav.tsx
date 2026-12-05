import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { AppTab } from '../types';
import { Globe, User, CloudSun, Compass } from 'lucide-react';

export const TopNav: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { 
    activeTab, 
    setActiveTab, 
    userProfile, 
    setIsWeatherModalOpen,
  } = useApp();

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'explore', label: t.nav.explore },
    { id: 'map', label: t.nav.map },
    { id: 'trips', label: t.nav.trips },
    { id: 'saved', label: t.nav.saved },
    { id: 'profile', label: t.nav.profile },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#F8F6F0]/90 backdrop-blur-md border-b border-[#E8E3D7] transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 py-3.5">
        {/* Zone 1: Eco-Calm botanical wordmark */}
        <button
          onClick={() => setActiveTab('explore')}
          className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
        >
          <div className="w-9 h-9 rounded-2xl bg-[#2A523D] flex items-center justify-center text-[#F8F6F0] shadow-sm shadow-[#2A523D]/10 group-hover:scale-105 transition-all">
            <Compass className="w-4 h-4 stroke-[2.2] group-hover:rotate-45 transition-transform duration-500 text-[#E5EDE7]" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D2A22] group-hover:text-[#2A523D] transition-colors">
              TOCA
            </span>
            <span className="hidden sm:inline-block text-[11px] font-semibold text-[#2A523D] bg-[#E5EDE7] border border-[#CBD8CE] px-2.5 py-0.5 rounded-full">
              Eco-Explore
            </span>
          </div>
        </button>

        {/* Zone 2: Organic soft pill navigation links */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-[#EFECE4] rounded-full border border-[#E8E3D7]">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'text-[#F8F6F0] bg-[#2A523D] shadow-sm'
                    : 'text-[#6B7B71] hover:text-[#1D2A22] hover:bg-white/60'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Mindful action buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Live Weather & Safe Travel Trigger */}
          <button
            onClick={() => setIsWeatherModalOpen(true)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F3EFE7] text-[#1D2A22] text-xs font-semibold flex items-center gap-1.5 transition-all border border-[#E8E3D7] shadow-xs cursor-pointer active:scale-95"
            title="Live Weather & Safe Travel Advisories"
          >
            <CloudSun className="w-4 h-4 text-[#C86B4F]" />
            <span className="hidden xl:inline text-[11px]">Weather</span>
          </button>

          {/* User Profile Avatar / Settings trigger */}
          <button
            onClick={() => setActiveTab('profile')}
            className={`min-h-[38px] px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all border cursor-pointer active:scale-95 ${
              activeTab === 'profile'
                ? 'bg-[#2A523D] border-[#2A523D] text-[#F8F6F0]'
                : 'bg-white hover:bg-[#F3EFE7] text-[#1D2A22] border-[#E8E3D7]'
            }`}
            title={userProfile.isLoggedIn ? `${userProfile.name} profile` : 'Profile & Settings'}
          >
            {userProfile.isLoggedIn ? (
              <>
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  referrerPolicy="no-referrer"
                  className="w-5 h-5 rounded-full object-cover ring-1 ring-[#CBD8CE]"
                />
                <span className="hidden lg:inline text-xs truncate max-w-[100px] font-medium">
                  {userProfile.name.split(' ')[0]}
                </span>
              </>
            ) : (
              <>
                <User className="w-3.5 h-3.5 text-[#6B7B71]" />
                <span className="hidden sm:inline text-xs">Profile</span>
              </>
            )}
          </button>

          {/* Bilingual Toggle Button */}
          <button
            onClick={toggleLanguage}
            className="min-h-[38px] px-3.5 py-1.5 text-xs font-bold text-[#F8F6F0] bg-[#2A523D] hover:bg-[#234533] rounded-full transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
          >
            <Globe className="w-3.5 h-3.5 text-[#E5EDE7]" />
            <span className="font-mono">{language === 'en' ? 'বাংলা' : 'EN'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
