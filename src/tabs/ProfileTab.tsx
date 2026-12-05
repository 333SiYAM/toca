import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { Division, TravelerType } from '../types';
import { authService } from '../services/authService';
import {
  Globe,
  PhoneCall,
  Shield,
  Smartphone,
  HardDrive,
  Info,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Sparkles,
  HeartHandshake,
  User,
  ShieldCheck,
  MapPin,
  Compass,
  Calendar,
  Bookmark,
  Banknote,
  LogOut,
  LogIn,
  Edit3,
  Award,
  Phone,
  Flame,
  Check,
  AlertTriangle,
  DownloadCloud,
  X,
  ShieldAlert,
  Lock,
  KeyRound,
  AlertCircle,
  Camera,
  Image as ImageIcon,
} from 'lucide-react';

export const ProfileTab: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { 
    reopenOnboarding, 
    savedDestinationIds,
    trips,
    userProfile,
    updateUserProfile,
    toggleVisitedDivision,
    logoutUser,
    setIsLoginModalOpen,
    showToast 
  } = useApp();

  const [isEditingBio, setIsEditingBio] = useState(false);
  const [bioInput, setBioInput] = useState(userProfile.bio || '');

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(userProfile.name);
  const [editAvatar, setEditAvatar] = useState(userProfile.avatar);
  const [editPhone, setEditPhone] = useState(userProfile.phone || '');
  const [editTravelerType, setEditTravelerType] = useState<TravelerType>(userProfile.travelerType);
  const [editHomeDivision, setEditHomeDivision] = useState<Division>(userProfile.homeDivision);
  const [editEmergencyName, setEditEmergencyName] = useState(userProfile.emergencyContactName || '');
  const [editEmergencyPhone, setEditEmergencyPhone] = useState(userProfile.emergencyContactPhone || '');
  const [isDownloadingOffline, setIsDownloadingOffline] = useState(false);

  // Security & Password Change
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Synchronize form states when userProfile updates
  useEffect(() => {
    setEditName(userProfile.name);
    setEditAvatar(userProfile.avatar);
    setEditPhone(userProfile.phone || '');
    setEditTravelerType(userProfile.travelerType);
    setEditHomeDivision(userProfile.homeDivision);
    setEditEmergencyName(userProfile.emergencyContactName || '');
    setEditEmergencyPhone(userProfile.emergencyContactPhone || '');
    setBioInput(userProfile.bio || '');
  }, [userProfile]);

  const allDivisions: Division[] = [
    'Dhaka',
    'Chattogram',
    'Sylhet',
    'Khulna',
    'Rajshahi',
    'Barishal',
    'Rangpur',
    'Mymensingh',
  ];

  const totalTripsBudget = trips.reduce((acc, trip) => acc + (trip.budget?.totalBDT || 0), 0);
  const visitedCount = userProfile.visitedDivisions?.length || 0;
  const visitedPercentage = Math.round((visitedCount / allDivisions.length) * 100);

  const handleSaveBio = () => {
    updateUserProfile({ bio: bioInput.trim() });
    setIsEditingBio(false);
    showToast('Traveler bio updated ✓');
  };

  const handleSaveFullProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: editName,
      avatar: editAvatar,
      phone: editPhone,
      travelerType: editTravelerType,
      homeDivision: editHomeDivision,
      emergencyContactName: editEmergencyName,
      emergencyContactPhone: editEmergencyPhone,
    });
    setIsEditingProfile(false);
    showToast('Traveler profile details updated ✓');
  };

  const handleDownloadAllOffline = () => {
    setIsDownloadingOffline(true);
    showToast('Downloading offline travel packages for all 14 places... 📥');
    setTimeout(() => {
      setIsDownloadingOffline(false);
      showToast('All 14 Bangladesh destination guides stored offline! Ready for zero-network journeys. ✓');
    }, 1800);
  };

  const handleClearCache = () => {
    localStorage.removeItem('toca_saved_destinations');
    localStorage.removeItem('toca_saved_destinations_v4');
    localStorage.removeItem('toca_trips');
    localStorage.removeItem('toca_trips_v4');
    showToast('Local offline storage reset successfully');
    setTimeout(() => {
      window.location.reload();
    }, 800);
  };

  // Badges calculations
  const badges = [
    {
      id: 'badge-divisions-half',
      title_en: 'Bengal Voyager',
      title_bn: 'বাংলা পরিব্রাজক',
      desc_en: 'Explored 4 or more Divisions of Bangladesh',
      desc_bn: 'বাংলাদেশের ৪টি বা তার বেশি বিভাগ ভ্রমণ করেছেন',
      icon: '🗺️',
      unlocked: visitedCount >= 4,
    },
    {
      id: 'badge-sundarbans',
      title_en: 'Mangrove Sentinel',
      title_bn: 'সুন্দরবন প্রহরী',
      desc_en: 'Visited Khulna division & Sundarbans Tiger Sanctuary',
      desc_bn: 'খুলনা বিভাগ ও সুন্দরবন ম্যানগ্রোভ বন ভ্রমণ করেছেন',
      icon: '🐅',
      unlocked: userProfile.visitedDivisions?.includes('Khulna'),
    },
    {
      id: 'badge-haor',
      title_en: 'Haor Voyager',
      title_bn: 'হাওর নাবিক',
      desc_en: 'Explored Sylhet division & Tanguar Haor wetland',
      desc_bn: 'সিলেট বিভাগ ও টাঙ্গুয়ার হাওর ভ্রমণ করেছেন',
      icon: '⛵',
      unlocked: userProfile.visitedDivisions?.includes('Sylhet'),
    },
    {
      id: 'badge-clouds',
      title_en: 'Cloud Wanderer',
      title_bn: 'মেঘের যাযাবর',
      desc_en: 'Visited Chattogram hill tracts (Sajek & Nilgiri)',
      desc_bn: 'চট্টগ্রামের পাহাড়ি সাজেক ও নীলগিরি ভ্রমণ করেছেন',
      icon: '☁️',
      unlocked: userProfile.visitedDivisions?.includes('Chattogram'),
    },
    {
      id: 'badge-heritage',
      title_en: 'Pala & Mughal Scholar',
      title_bn: 'ঐতিহ্য সন্ধানী',
      desc_en: 'Visited Rajshahi / Dhaka historic UNESCO monuments',
      desc_bn: 'রাজশাহী বা ঢাকার ঐতিহাসিক প্রত্নতাত্ত্বিক স্থান ভ্রমণ করেছেন',
      icon: '🏛️',
      unlocked: userProfile.visitedDivisions?.includes('Rajshahi') || userProfile.visitedDivisions?.includes('Dhaka'),
    },
  ];

  return (
    <div className="space-y-6 pb-16 animate-fadeIn">
      {/* Title */}
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#1D2A22] tracking-tight">
          {t.profile.title}
        </h1>
        <p className="text-xs sm:text-sm text-[#6B7B71] font-medium mt-0.5">
          {t.profile.subtitle}
        </p>
      </div>

      {/* Main User Profile Identity Card */}
      <div className="p-5 sm:p-6 glass-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Avatar with status and quick-edit button */}
            <div className="relative shrink-0 group">
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-3xl object-cover ring-2 ring-emerald-600/30 shadow-md"
              />
              <button
                type="button"
                onClick={() => setIsEditingProfile(true)}
                className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity cursor-pointer"
                title="Change Avatar"
              >
                <Camera className="w-5 h-5 drop-shadow" />
              </button>
              {userProfile.passportOrNidVerified && (
                <div 
                  className="absolute -bottom-1 -right-1 p-1 bg-[#2A523D] hover:bg-[#234533] text-white rounded-full ring-2 ring-white shadow-sm"
                  title="National Identity / Passport Verified"
                >
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* Name & Role */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-extrabold text-[#1D2A22]">
                  {userProfile.name || 'Traveler'}
                </h2>
                {userProfile.isLoggedIn && (
                  <span className="px-2 py-0.5 rounded-md bg-[#E5EDE7] border border-[#CBD8CE] text-[#2A523D] text-[10px] font-bold font-mono">
                    NID VERIFIED
                  </span>
                )}
              </div>

              <p className="text-xs text-[#6B7B71] font-mono">
                {userProfile.email || 'Local Explorer Mode'}
                {userProfile.phone ? ` · ${userProfile.phone}` : ''}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-lg bg-white text-[#3E5246] font-medium text-[11px]">
                  {userProfile.travelerType}
                </span>
                <span className="text-[#8E9C93]">·</span>
                <span className="text-[#566D60] font-medium text-[11px] flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#2A523D]" />
                  {userProfile.homeDivision} Division
                </span>
              </div>
            </div>
          </div>

          {/* Edit & Sign-in Actions */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {userProfile.isLoggedIn ? (
              <>
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="px-3.5 py-2 rounded-3xl bg-white hover:bg-white text-[#26382E] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#566D60]" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={() => {
                    setPasswordError(null);
                    setIsChangingPassword(true);
                  }}
                  className="px-3.5 py-2 rounded-3xl bg-white hover:bg-white text-[#26382E] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Change your login password"
                >
                  <Lock className="w-3.5 h-3.5 text-[#566D60]" />
                  <span>Security</span>
                </button>
                <button
                  onClick={logoutUser}
                  className="px-3 py-2 rounded-3xl border border-[#E8E3D7] hover:bg-[#F7EBE7] hover:border-[#EDD4CC] text-rose-400 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Switch account or sign out"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsEditingProfile(true)}
                  className="px-3.5 py-2 rounded-3xl bg-white hover:bg-white text-[#26382E] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Edit3 className="w-3.5 h-3.5 text-[#566D60]" />
                  <span>Set Name & Profile</span>
                </button>
                <button
                  onClick={() => setIsLoginModalOpen(true)}
                  className="px-4 py-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Guest Mode Notice */}
        {!userProfile.isLoggedIn && (
          <div className="p-3.5 bg-amber-50/80 rounded-3xl border border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-200 animate-fadeIn">
            <div className="flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Browsing in Guest Mode</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Sign in or create an account to unlock verified traveler status, save custom day-by-day itineraries, and sync offline guides.
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="px-3.5 py-1.5 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white text-xs font-bold shrink-0 self-start sm:self-auto shadow-sm shadow-[#2A523D]/4"
            >
              Sign In Now
            </button>
          </div>
        )}

        {/* Bio Section */}
        <div className="pt-2 border-t border-[#E8E3D7]">
          {!isEditingBio ? (
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs text-[#566D60] italic">
                "{userProfile.bio || 'Exploring the rivers, tea hills, and ancient heritage of Bangladesh.'}"
              </p>
              <button
                onClick={() => setIsEditingBio(true)}
                className="text-[11px] text-[#2A523D] font-semibold hover:underline shrink-0"
              >
                Edit Bio
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              <textarea
                value={bioInput}
                onChange={(e) => setBioInput(e.target.value)}
                maxLength={160}
                placeholder="Share your travel philosophy or favorite Bangladesh journey..."
                className="w-full p-2.5 rounded-3xl border border-[#E8E3D7] text-xs text-[#26382E] focus:outline-none focus:ring-2 focus:ring-emerald-700"
                rows={2}
              />
              <div className="flex items-center justify-end gap-2">
                <button
                  onClick={() => setIsEditingBio(false)}
                  className="px-3 py-1 rounded-lg text-xs text-[#6B7B71] hover:text-[#3E5246]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveBio}
                  className="px-3.5 py-1 rounded-lg bg-[#2A523D] hover:bg-[#234533] text-white text-xs font-bold hover:bg-emerald-900"
                >
                  Save Bio
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Emergency Contact Strip */}
        {userProfile.emergencyContactName && (
          <div className="p-3 bg-[#F7EBE7]/70 rounded-3xl border border-[#EDD4CC]/80 flex items-center justify-between text-xs text-rose-900">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#C86B4F] shrink-0" />
              <span>
                Emergency Contact: <strong>{userProfile.emergencyContactName}</strong> ({userProfile.emergencyContactPhone})
              </span>
            </div>
            <a
              href={`tel:${userProfile.emergencyContactPhone?.replace(/\s+/g, '')}`}
              className="px-2.5 py-1 rounded-lg bg-rose-600 text-white font-bold text-[11px] hover:bg-rose-700 transition-colors"
            >
              Call Contact
            </a>
          </div>
        )}
      </div>

      {/* Travel Journey Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 glass-card shadow-sm shadow-[#2A523D]/4 space-y-1">
          <div className="flex items-center gap-1.5 text-[#6B7B71] text-[11px] font-medium">
            <Bookmark className="w-3.5 h-3.5 text-[#2A523D]" />
            <span>Saved Places</span>
          </div>
          <p className="text-xl font-extrabold text-white font-mono">
            {savedDestinationIds.length}
          </p>
          <p className="text-[10px] text-[#8E9C93]">Available offline</p>
        </div>

        <div className="p-4 glass-card shadow-sm shadow-[#2A523D]/4 space-y-1">
          <div className="flex items-center gap-1.5 text-[#6B7B71] text-[11px] font-medium">
            <Calendar className="w-3.5 h-3.5 text-blue-700" />
            <span>Custom Trips</span>
          </div>
          <p className="text-xl font-extrabold text-white font-mono">
            {trips.length}
          </p>
          <p className="text-[10px] text-[#8E9C93]">Day itineraries</p>
        </div>

        <div className="p-4 glass-card shadow-sm shadow-[#2A523D]/4 space-y-1">
          <div className="flex items-center gap-1.5 text-[#6B7B71] text-[11px] font-medium">
            <Compass className="w-3.5 h-3.5 text-amber-700" />
            <span>Divisions Visited</span>
          </div>
          <p className="text-xl font-extrabold text-white font-mono">
            {visitedCount} / {allDivisions.length}
          </p>
          <p className="text-[10px] text-[#2A523D] font-semibold">{visitedPercentage}% completed</p>
        </div>

        <div className="p-4 glass-card shadow-sm shadow-[#2A523D]/4 space-y-1">
          <div className="flex items-center gap-1.5 text-[#6B7B71] text-[11px] font-medium">
            <Banknote className="w-3.5 h-3.5 text-teal-700" />
            <span>Trip Budget</span>
          </div>
          <p className="text-xl font-extrabold text-white font-mono">
            ৳{totalTripsBudget.toLocaleString()}
          </p>
          <p className="text-[10px] text-[#8E9C93]">Estimated BDT</p>
        </div>
      </div>

      {/* Interactive 8 Divisions of Bangladesh Tracker */}
      <div className="p-5 sm:p-6 glass-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#1D2A22] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#2A523D]" />
              <span>8 Administrative Divisions of Bangladesh</span>
            </h2>
            <p className="text-xs text-[#6B7B71]">
              Tap any division card to mark whether you have explored its heritage and attractions.
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-mono font-bold text-[#2A523D] bg-[#E5EDE7] px-2.5 py-1 rounded-lg border border-[#CBD8CE]">
              {visitedCount} of 8 Visited ({visitedPercentage}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-2.5 rounded-full bg-white overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-all duration-500 rounded-full"
            style={{ width: `${visitedPercentage}%` }}
          />
        </div>

        {/* Division Pills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
          {allDivisions.map((div) => {
            const isVisited = userProfile.visitedDivisions?.includes(div);
            return (
              <button
                key={div}
                onClick={() => toggleVisitedDivision(div)}
                className={`p-3 rounded-3xl border text-left transition-all flex items-center justify-between gap-2 cursor-pointer ${
                  isVisited
                    ? 'bg-[#E5EDE7]/70 border-emerald-300 text-emerald-950 font-bold shadow-sm shadow-[#2A523D]/4'
                    : 'bg-white border-[#E8E3D7] text-[#566D60] hover:bg-white'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs truncate">{div}</p>
                  <p className="text-[10px] text-[#8E9C93] font-normal">
                    {isVisited ? 'Explored ✓' : 'Tap to mark'}
                  </p>
                </div>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                  isVisited ? 'bg-[#2A523D] hover:bg-[#234533] text-white' : 'border border-[#E8E3D7]'
                }`}>
                  {isVisited && <Check className="w-3 h-3" />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Travel Badges Showcase */}
      <div className="p-5 sm:p-6 glass-card space-y-4">
        <h2 className="text-sm sm:text-base font-extrabold text-[#1D2A22] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Travel Achievement Badges</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`p-3.5 rounded-3xl border transition-all flex items-start gap-3 ${
                b.unlocked
                  ? 'bg-amber-50/50 border-amber-500/20 text-white'
                  : 'bg-white border-[#E8E3D7] text-[#8E9C93] opacity-60'
              }`}
            >
              <div className="text-2xl shrink-0 p-1.5 rounded-3xl bg-white shadow-sm shadow-[#2A523D]/4">
                {b.icon}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">
                  {language === 'bn' ? b.title_bn : b.title_en}
                </p>
                <p className="text-[11px] leading-tight text-[#6B7B71] mt-0.5">
                  {language === 'bn' ? b.desc_bn : b.desc_en}
                </p>
                <span className={`inline-block mt-1.5 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  b.unlocked ? 'bg-[#E5EDE7] text-[#2A523D]' : 'bg-white text-[#566D60]'
                }`}>
                  {b.unlocked ? 'UNLOCKED ★' : 'LOCKED'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bangladesh Emergency Hotlines (Life Safety Hub) */}
      <div className="p-5 sm:p-6 bg-white rounded-3xl border border-rose-100 shadow-sm space-y-4">
        <div>
          <h2 className="text-sm sm:text-base font-extrabold text-[#1D2A22] flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#C86B4F]" />
            <span>{t.profile.emergencyTitle}</span>
          </h2>
          <p className="text-xs text-[#6B7B71]">
            {t.profile.emergencySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Tourist Police */}
          <a
            href="tel:01320001299"
            className="p-3.5 rounded-3xl bg-[#E5EDE7]/70 border border-[#CBD8CE] hover:bg-[#E5EDE7] flex items-center justify-between transition-colors group cursor-pointer"
          >
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2A523D]" />
                <span>{t.profile.hotlineTouristPolice}</span>
              </p>
              <p className="text-[11px] text-[#2A523D] font-mono font-bold">
                +880 1320-001299
              </p>
              <p className="text-[10px] text-[#6B7B71]">24/7 Tourist support across all spots</p>
            </div>
            <div className="p-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white group-hover:scale-105 transition-transform">
              <PhoneCall className="w-4 h-4" />
            </div>
          </a>

          {/* National 999 */}
          <a
            href="tel:999"
            className="p-3.5 rounded-3xl bg-[#F7EBE7]/70 border border-[#EDD4CC] hover:bg-rose-100/70 flex items-center justify-between transition-colors group cursor-pointer"
          >
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-rose-200 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#C86B4F]" />
                <span>{t.profile.hotlineEmergency}</span>
              </p>
              <p className="text-[11px] text-rose-800 font-mono font-bold">
                Dial 999
              </p>
              <p className="text-[10px] text-[#6B7B71]">Police, Ambulance & Fire Service</p>
            </div>
            <div className="p-2 rounded-3xl bg-rose-600 text-white group-hover:scale-105 transition-transform">
              <PhoneCall className="w-4 h-4" />
            </div>
          </a>

          {/* National 333 */}
          <a
            href="tel:333"
            className="p-3.5 rounded-3xl bg-white border border-[#E8E3D7] hover:bg-white flex items-center justify-between transition-colors group cursor-pointer"
          >
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-white">
                {t.profile.hotlineGovtInfo}
              </p>
              <p className="text-[11px] text-[#3E5246] font-mono font-bold">
                Dial 333
              </p>
              <p className="text-[10px] text-[#6B7B71]">Government services & travel alerts</p>
            </div>
            <div className="p-2 rounded-3xl bg-stone-800 text-white group-hover:scale-105 transition-transform">
              <PhoneCall className="w-4 h-4" />
            </div>
          </a>

          {/* Health 16263 */}
          <a
            href="tel:16263"
            className="p-3.5 rounded-3xl bg-white border border-[#E8E3D7] hover:bg-white flex items-center justify-between transition-colors group cursor-pointer"
          >
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-white">
                National Health Hotline
              </p>
              <p className="text-[11px] text-[#3E5246] font-mono font-bold">
                Dial 16263
              </p>
              <p className="text-[10px] text-[#6B7B71]">Doctor consultations on the go</p>
            </div>
            <div className="p-2 rounded-3xl bg-stone-800 text-white group-hover:scale-105 transition-transform">
              <PhoneCall className="w-4 h-4" />
            </div>
          </a>
        </div>
      </div>

      {/* Offline Storage & Cache Manager */}
      <div className="p-5 sm:p-6 glass-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm sm:text-base font-extrabold text-[#1D2A22] flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-[#2A523D]" />
              <span>Offline Travel Packages & Cache</span>
            </h2>
            <p className="text-xs text-[#6B7B71]">
              TOCA stores travel itineraries, GPS coordinates, and safety contacts locally for zero-reception journeys.
            </p>
          </div>

          <button
            onClick={handleDownloadAllOffline}
            disabled={isDownloadingOffline}
            className="px-4 py-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shrink-0 transition-all cursor-pointer shadow-sm"
          >
            <DownloadCloud className={`w-4 h-4 ${isDownloadingOffline ? 'animate-bounce' : ''}`} />
            <span>{isDownloadingOffline ? 'Downloading...' : 'Cache All 14 Guides'}</span>
          </button>
        </div>

        <div className="p-3.5 bg-white rounded-3xl border border-[#E8E3D7] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="font-mono font-bold text-[#26382E]">
              ~2.4 MB Cached
            </span>
            <span className="text-[#8E9C93]">·</span>
            <span className="text-[#566D60]">
              14 destinations · {trips.length} itineraries · 8 divisions
            </span>
          </div>

          <button
            onClick={handleClearCache}
            className="text-xs font-semibold text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Local Cache</span>
          </button>
        </div>
      </div>


      {/* App Preferences & Controls */}
      <div className="p-5 sm:p-6 glass-card space-y-4">
        <h2 className="text-sm sm:text-base font-extrabold text-[#1D2A22]">
          {t.profile.settingsTitle}
        </h2>

        <div className="space-y-3">
          {/* Language Switch */}
          <div className="p-3.5 rounded-3xl bg-white border border-[#E8E3D7] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#2A523D]" />
              <div>
                <p className="text-xs font-bold text-white">
                  {t.profile.languageToggle}
                </p>
                <p className="text-[11px] text-[#6B7B71]">
                  Switch between English and বাংলা
                </p>
              </div>
            </div>

            <div className="flex items-center p-1 bg-[#EFECE4] rounded-full border border-[#E8E3D7] text-xs font-bold">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  language === 'en'
                    ? 'bg-[#2A523D] text-[#F8F6F0] shadow-xs'
                    : 'text-[#6B7B71] hover:text-[#1D2A22]'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('bn')}
                className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                  language === 'bn'
                    ? 'bg-[#2A523D] text-[#F8F6F0] shadow-xs'
                    : 'text-[#6B7B71] hover:text-[#1D2A22]'
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Replay Onboarding */}
          <div className="p-3.5 rounded-3xl bg-white border border-[#E8E3D7] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#2A523D]" />
              <div>
                <p className="text-xs font-bold text-white">
                  {t.profile.reopenOnboarding}
                </p>
                <p className="text-[11px] text-[#6B7B71]">
                  Revisit TOCA brand values and feature tour
                </p>
              </div>
            </div>

            <button
              onClick={reopenOnboarding}
              className="px-3.5 py-1.5 rounded-3xl border border-[#E8E3D7] text-[#26382E] text-xs font-semibold hover:bg-white transition-colors"
            >
              Replay Tour
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profile Full Modal */}
      {isEditingProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-[#E8E3D7] overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-5 bg-[#2A523D] text-[#F8F6F0] flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#F8F6F0]">Edit Traveler Profile</h3>
                <p className="text-xs text-emerald-200">Update your traveler identity in TOCA</p>
              </div>
              <button
                onClick={() => setIsEditingProfile(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-[#F8F6F0] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveFullProfile} className="p-5 space-y-4 overflow-y-auto">
              {/* Avatar Selector */}
              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-2">
                  Choose Profile Avatar
                </label>
                <div className="flex items-center gap-3">
                  <img
                    src={editAvatar}
                    alt="Current Avatar"
                    className="w-14 h-14 rounded-3xl object-cover ring-2 ring-emerald-600 shadow-sm shrink-0"
                  />
                  <div className="flex-1">
                    <p className="text-[11px] text-[#6B7B71] mb-1.5">Pick a curated travel character or custom photo:</p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80', label: 'Backpacker' },
                        { url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80', label: 'Photographer' },
                        { url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80', label: 'Explorer' },
                        { url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80', label: 'Naturalist' },
                        { url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80', label: 'Minimalist' },
                      ].map((av, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setEditAvatar(av.url)}
                          className={`w-9 h-9 rounded-3xl overflow-hidden border-2 transition-all cursor-pointer ${
                            editAvatar === av.url ? 'border-emerald-700 ring-2 ring-emerald-400 scale-105' : 'border-[#E8E3D7] opacity-70 hover:opacity-100'
                          }`}
                          title={av.label}
                        >
                          <img src={av.url} alt={av.label} className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Custom Image URL Option */}
                <div className="mt-2.5">
                  <input
                    type="url"
                    value={editAvatar}
                    onChange={(e) => setEditAvatar(e.target.value)}
                    placeholder="Or paste any custom image URL (https://...)"
                    className="w-full px-3 py-1.5 rounded-3xl border border-[#E8E3D7] text-xs text-[#3E5246] focus:outline-none focus:ring-2 focus:ring-emerald-700 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-1">
                  Traveler Name
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#26382E] mb-1">
                  Mobile Number (+880)
                </label>
                <input
                  type="text"
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Traveler Type
                  </label>
                  <select
                    value={editTravelerType}
                    onChange={(e) => setEditTravelerType(e.target.value as TravelerType)}
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="Domestic Explorer">Domestic Explorer</option>
                    <option value="Student Backpacker">Student Backpacker</option>
                    <option value="Family Planner">Family Planner</option>
                    <option value="International Tourist">International Tourist</option>
                    <option value="Solo Adventurer">Solo Adventurer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Home Division
                  </label>
                  <select
                    value={editHomeDivision}
                    onChange={(e) => setEditHomeDivision(e.target.value as Division)}
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    {allDivisions.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Emergency Contact Name
                  </label>
                  <input
                    type="text"
                    value={editEmergencyName}
                    onChange={(e) => setEditEmergencyName(e.target.value)}
                    placeholder="e.g. Brother / Parent"
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#26382E] mb-1">
                    Emergency Phone
                  </label>
                  <input
                    type="text"
                    value={editEmergencyPhone}
                    onChange={(e) => setEditEmergencyPhone(e.target.value)}
                    placeholder="+880 18..."
                    className="w-full px-3 py-2 rounded-3xl border border-[#E8E3D7] text-xs font-mono focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E3D7]">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-4 py-2 rounded-3xl text-xs font-semibold text-[#566D60] hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white text-xs font-bold shadow-sm"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {isChangingPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#E8E3D7] shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8E3D7] pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-[#2A523D]" />
                <h3 className="text-base font-bold text-[#1D2A22]">Security & Password</h3>
              </div>
              <button
                onClick={() => setIsChangingPassword(false)}
                className="p-1 rounded-full text-[#8E9C93] hover:text-[#3E5246]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {passwordError && (
              <div className="p-3 bg-[#F7EBE7] border border-[#EDD4CC] rounded-3xl text-xs text-rose-800 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#C86B4F] shrink-0 mt-0.5" />
                <span>{passwordError}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setPasswordError(null);
                if (newPassword.length < 6) {
                  setPasswordError('New password must be at least 6 characters');
                  return;
                }
                if (newPassword !== confirmNewPassword) {
                  setPasswordError('New passwords do not match');
                  return;
                }
                const result = authService.changePassword(userProfile.id, oldPassword, newPassword);
                if (!result.success) {
                  setPasswordError(result.error || 'Failed to change password');
                  return;
                }
                setIsChangingPassword(false);
                setOldPassword('');
                setNewPassword('');
                setConfirmNewPassword('');
                showToast('Password updated successfully ✓');
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <label className="block font-bold text-[#26382E] mb-1">Current Password *</label>
                <input
                  type="password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26382E] mb-1">New Password (min 6 chars) *</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-[#26382E] mb-1">Confirm New Password *</label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 rounded-3xl border border-[#E8E3D7] font-mono text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#E8E3D7]">
                <button
                  type="button"
                  onClick={() => setIsChangingPassword(false)}
                  className="px-4 py-2 rounded-3xl font-semibold text-[#566D60] hover:bg-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-white font-bold shadow-sm"
                >
                  Update Password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* End of modals */}
    </div>
  );
};
