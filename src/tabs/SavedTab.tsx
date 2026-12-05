import React, { useMemo } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinations';
import { DestinationVisual } from '../components/DestinationVisual';
import {
  Bookmark,
  Compass,
  Trash2,
  CalendarPlus,
  ArrowRight,
  HardDriveDownload,
  Clock,
  Sparkles,
} from 'lucide-react';

export const SavedTab: React.FC = () => {
  const { language, t } = useLanguage();
  const { 
    savedDestinationIds, 
    toggleSaveDestination, 
    setSelectedDestination, 
    setActiveTab,
    showToast 
  } = useApp();

  const savedDestinations = useMemo(() => {
    return DESTINATIONS.filter((d) => savedDestinationIds.includes(d.id));
  }, [savedDestinationIds]);

  return (
    <div className="space-y-6 pb-16 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#1D2A22] tracking-tight">
            {t.saved.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#6B7B71] font-medium mt-0.5">
            {t.saved.subtitle}
          </p>
        </div>

        {savedDestinations.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#2A523D] bg-[#E5EDE7] border border-[#CBD8CE] px-3 py-1.5 rounded-3xl flex items-center gap-1.5">
              <HardDriveDownload className="w-3.5 h-3.5" />
              <span>{savedDestinations.length} Cached Offline</span>
            </span>
          </div>
        )}
      </div>

      {/* Grid or Empty State */}
      {savedDestinations.length === 0 ? (
        <div className="p-8 sm:p-12 text-center rounded-3xl bg-white border border-[#E8E3D7] space-y-4 shadow-xs">
          <Bookmark className="w-12 h-12 text-[#CBD8CE] mx-auto" />
          <h3 className="text-lg font-bold text-[#1D2A22]">{t.saved.noSavedTitle}</h3>
          <p className="text-xs sm:text-sm text-[#6B7B71] max-w-md mx-auto">
            {t.saved.noSavedDesc}
          </p>
          <button
            onClick={() => setActiveTab('explore')}
            className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#2A523D] text-[#F8F6F0] font-semibold text-xs sm:text-sm hover:bg-[#234533] transition-colors shadow-xs inline-flex items-center gap-2 cursor-pointer active:scale-95"
          >
            <span>{t.saved.exploreBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {savedDestinations.map((destination) => (
            <div
              key={destination.id}
              onClick={() => setSelectedDestination(destination)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#E8E3D7] hover:border-[#CBD8CE] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative">
                <DestinationVisual destination={destination} aspect="card" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveDestination(destination.id);
                  }}
                  className="absolute top-3.5 right-3.5 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/90 hover:bg-[#F7EBE7] text-[#C86B4F] backdrop-blur-md transition-colors shadow-xs cursor-pointer active:scale-90"
                  aria-label="Remove bookmark"
                  title="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#6B7B71] font-medium">
                    <span className="text-[#2A523D] font-semibold">{destination.division}</span>
                    <span aria-hidden="true">·</span>
                    <span>{language === 'bn' ? destination.district_bn : destination.district_en}</span>
                    <span aria-hidden="true">·</span>
                    <span>{destination.category}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#1D2A22] group-hover:text-[#2A523D] transition-colors mt-1 line-clamp-1">
                    {language === 'bn' ? destination.name_bn : destination.name_en}
                  </h3>
                  <p className="text-xs text-[#566D60] line-clamp-2 mt-1 leading-relaxed">
                    {language === 'bn' ? destination.short_description_bn : destination.short_description_en}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E8E3D7] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#2A523D] font-semibold">
                    ৳{destination.budget_min_bdt.toLocaleString()} – ৳{destination.budget_max_bdt.toLocaleString()}
                  </span>
                  <span className="text-[#6B7B71] font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#8E9C93]" />
                    {language === 'bn' ? destination.estimated_duration_bn : destination.estimated_duration_en}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
