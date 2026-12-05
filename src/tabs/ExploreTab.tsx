import React, { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { DESTINATIONS, DIVISIONS, CATEGORIES } from '../data/destinations';
import { Destination } from '../types';
import { DestinationVisual } from '../components/DestinationVisual';
import {
  Search,
  Bookmark,
  CalendarPlus,
  Compass,
  ArrowRight,
  FilterX,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock,
  Play,
  Heart,
  Video,
  Image as ImageIcon,
  Flame,
  CloudSun,
  Bot,
  ChevronRight,
} from 'lucide-react';

export const ExploreTab: React.FC = () => {
  const { language, t } = useLanguage();
  const {
    setSelectedDestination,
    isDestinationSaved,
    toggleSaveDestination,
    searchQuery,
    setSearchQuery,
    selectedDivision,
    setSelectedDivision,
    selectedCategory,
    setSelectedCategory,
    setActiveVideoReelDest,
    setIsWeatherModalOpen,
  } = useApp();

  const [onlyVideosFilter, setOnlyVideosFilter] = useState(false);

  const featuredDestination = DESTINATIONS[0]; // Sreemangal tea & rainforest
  const destinationsWithVideos = DESTINATIONS.filter((d) => d.shortVideo);

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      // Videos filter
      if (onlyVideosFilter && !d.shortVideo) {
        return false;
      }
      // Division filter
      if (selectedDivision !== 'All' && d.division !== selectedDivision) {
        return false;
      }
      // Category filter
      if (selectedCategory !== 'All' && d.category !== selectedCategory) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchEn = d.name_en.toLowerCase().includes(query);
        const matchBn = d.name_bn.toLowerCase().includes(query);
        const matchDistrictEn = d.district_en.toLowerCase().includes(query);
        const matchDistrictBn = d.district_bn.toLowerCase().includes(query);
        const matchDesc = d.short_description_en.toLowerCase().includes(query);
        const matchCategory = d.category.toLowerCase().includes(query);
        return matchEn || matchBn || matchDistrictEn || matchDistrictBn || matchDesc || matchCategory;
      }
      return true;
    });
  }, [selectedDivision, selectedCategory, searchQuery, onlyVideosFilter]);

  return (
    <div className="space-y-8 pb-16 animate-fadeIn">
      {/* Editorial Hero Header — Organic Calm Heritage Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#2A523D] text-[#F8F6F0] p-6 sm:p-8 shadow-sm">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="flex items-center gap-2 text-xs text-[#CBD8CE] font-semibold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#C86B4F]" />
            <span>TOCA · {t.appTagline}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#F8F6F0] leading-tight">
            {t.explore.greeting}
          </h1>
          <p className="text-sm sm:text-base text-[#CBD8CE] font-medium">
            {t.explore.subheading}
          </p>

          {/* Search Bar inside Hero */}
          <div className="pt-2">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#8E9C93] pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.explore.searchPlaceholder}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white text-[#1D2A22] placeholder-[#8E9C93] text-sm font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-[#CBD8CE] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-xs text-[#6B7B71] hover:text-[#1D2A22] px-2.5 py-1 bg-[#F2EFE9] rounded-lg"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Live Weather & Safe Travel Conditions Strip — Calm Sage Card */}
      <section className="bg-[#EAF0EB] text-[#1D2A22] rounded-3xl p-4 sm:p-5 border border-[#CBD8CE] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center border border-[#CBD8CE] shadow-xs shrink-0 mt-0.5">
            <CloudSun className="w-5 h-5 text-[#C86B4F]" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-[#2A523D] tracking-wider uppercase">
                {language === 'bn' ? 'লাইভ আবহাওয়া ও নিরাপত্তা' : 'Live Weather & Travel Safety'}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-white text-[#2A523D] border border-[#CBD8CE] flex items-center gap-1.5 shadow-2xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2A523D] animate-gentle-pulse" />
                <span>{language === 'bn' ? 'ভ্রমণ সহায়ক আবহাওয়া' : 'Safe for Exploration'}</span>
              </span>
            </div>
            <p className="text-xs text-[#566D60] leading-relaxed max-w-xl">
              {language === 'bn'
                ? 'বাংলাদেশের প্রধান প্রধান পর্যটন অঞ্চলে তাপমাত্রা ২৫°–৩২° সে. এর মধ্যে। পাহাড়ি ও উপকূলীয় নৌযানে নিরাপত্তা বিধি মেনে চলুন।'
                : 'Current temperature across major tourist regions averages 25°C – 31°C. Rivers and hill routes are clear. Safe conditions for sightseeing.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
          <button
            onClick={() => setIsWeatherModalOpen(true)}
            className="px-3.5 py-2 rounded-2xl bg-white hover:bg-[#F2EFE9] text-[#2A523D] text-xs font-bold transition-all border border-[#CBD8CE] flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
          >
            <CloudSun className="w-3.5 h-3.5 text-[#C86B4F]" />
            <span>{language === 'bn' ? '৮ বিভাগের আবহাওয়া' : '8-Division Weather'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Bangladesh in Motion — Short Travel Video Reels Carousel */}
      {!searchQuery && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-[#C86B4F] fill-rose-500" />
              <h2 className="text-base sm:text-lg font-bold text-[#1D2A22]">
                Bangladesh in Motion — Short Travel Reels
              </h2>
            </div>
            <button
              onClick={() => setActiveVideoReelDest(destinationsWithVideos[0])}
              className="text-xs font-semibold text-[#2A523D] hover:underline flex items-center gap-1"
            >
              <span>Watch Reels</span>
              <Play className="w-3 h-3 fill-current" />
            </button>
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar">
            {destinationsWithVideos.map((dest) => (
              <div
                key={dest.id}
                onClick={() => setActiveVideoReelDest(dest)}
                className="relative shrink-0 w-44 sm:w-52 h-64 sm:h-72 rounded-3xl overflow-hidden cursor-pointer group shadow-sm hover:shadow-lg transition-all border border-[#E8E3D7]"
              >
                {/* Poster / Thumbnail Image */}
                <img
                  src={dest.shortVideo?.posterUrl || dest.images[0]?.url}
                  alt={dest.name_en}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (dest.shortVideo?.youtubeId) {
                      (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${dest.shortVideo.youtubeId}/hqdefault.jpg`;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] text-white font-medium border border-white/10">
                  <span>{dest.division}</span>
                </div>

                {/* Center Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white ring-2 ring-white/50 group-hover:scale-110 transition-transform">
                    <Play className="w-5 h-5 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white space-y-0.5">
                  <p className="text-xs font-bold truncate drop-shadow">
                    {language === 'bn' ? dest.name_bn : dest.name_en}
                  </p>
                  <p className="text-[10px] text-[#3E5246] truncate">
                    {language === 'bn' ? dest.shortVideo?.title_bn : dest.shortVideo?.title_en}
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10px] text-[#2A523D] font-mono">
                    <span>{dest.shortVideo?.durationSec}s reel</span>
                    <span className="flex items-center gap-1 text-[#26382E]">
                      <Heart className="w-2.5 h-2.5 fill-rose-500 text-[#C86B4F]" />
                      {dest.shortVideo?.likesCount}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Destination Showcase Card */}
      {!searchQuery && selectedDivision === 'All' && selectedCategory === 'All' && !onlyVideosFilter && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#1D2A22]">
              {t.explore.featuredTitle}
            </h2>
            <span className="text-xs font-semibold text-[#2A523D] tracking-wider uppercase font-mono">
              ★ {t.explore.featuredBadge}
            </span>
          </div>

          <div 
            onClick={() => setSelectedDestination(featuredDestination)}
            className="group cursor-pointer rounded-3xl overflow-hidden glass-panel hover:shadow-md transition-all"
          >
            <div className="relative">
              <DestinationVisual destination={featuredDestination} aspect="hero" />
              <div className="absolute top-4 right-4 z-20 flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveDestination(featuredDestination.id);
                  }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
                  aria-label="Bookmark destination"
                >
                  <Bookmark
                    className={`w-5 h-5 ${isDestinationSaved(featuredDestination.id) ? 'fill-emerald-400 text-[#2A523D]' : ''}`}
                  />
                </button>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-[#6B7B71] font-medium">
                  <span className="text-[#2A523D] font-semibold">{featuredDestination.division}</span>
                  <span aria-hidden="true">·</span>
                  <span>{language === 'bn' ? featuredDestination.district_bn : featuredDestination.district_en}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredDestination.category}</span>
                </div>
                <span className="text-xs font-bold font-mono text-[#2A523D] bg-[#E5EDE7] px-2.5 py-1 rounded-md border border-[#CBD8CE]">
                  ৳{featuredDestination.budget_min_bdt.toLocaleString()} – ৳{featuredDestination.budget_max_bdt.toLocaleString()}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-[#1D2A22] group-hover:text-[#2A523D] transition-colors">
                {language === 'bn' ? featuredDestination.name_bn : featuredDestination.name_en}
              </h3>
              <p className="text-sm text-[#566D60] line-clamp-2 leading-relaxed">
                {language === 'bn' ? featuredDestination.short_description_bn : featuredDestination.short_description_en}
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#2A523D] inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  {t.explore.exploreGuide} <ArrowRight className="w-4 h-4" />
                </span>
                <span className="text-[11px] text-[#8E9C93] font-mono">
                  {featuredDestination.last_verified_at}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter Options Strip: Categories & Media Type */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1D2A22]">
            {t.explore.categoriesHeader}
          </h2>
          {/* Quick toggle for video-only */}
          <button
            onClick={() => setOnlyVideosFilter(!onlyVideosFilter)}
            className={`min-h-[36px] px-3 py-1 text-xs font-semibold rounded-3xl flex items-center gap-1.5 transition-all border ${
              onlyVideosFilter
                ? 'bg-[#2A523D] text-[#F8F6F0] border-[#2A523D] shadow-xs'
                : 'bg-white text-[#566D60] hover:bg-white border-[#E8E3D7]'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>Short Video Reels</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[42px] px-4 py-2 text-xs font-semibold rounded-full whitespace-nowrap transition-all border cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-[#2A523D] text-[#F8F6F0] border-[#2A523D] shadow-xs'
                    : 'bg-white text-[#6B7B71] hover:text-[#1D2A22] hover:bg-[#F2EFE9] border-[#E8E3D7]'
                }`}
              >
                {cat === 'All' ? 'All Experiences' : cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Eight Administrative Divisions Selector */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1D2A22]">
            {t.explore.divisionsHeader}
          </h2>
          {selectedDivision !== 'All' && (
            <button
              onClick={() => setSelectedDivision('All')}
              className="text-xs text-[#2A523D] font-semibold hover:underline cursor-pointer"
            >
              Show All (8 Divisions)
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {DIVISIONS.map((div) => {
            const isActive = selectedDivision === div;
            return (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`min-h-[42px] px-4 py-2 text-xs font-medium rounded-full whitespace-nowrap transition-all border cursor-pointer active:scale-95 ${
                  isActive
                    ? 'bg-[#2A523D] text-[#F8F6F0] border-[#2A523D] shadow-xs font-semibold'
                    : 'bg-white text-[#6B7B71] hover:text-[#1D2A22] hover:bg-[#F2EFE9] border-[#E8E3D7]'
                }`}
              >
                {div === 'All' ? t.explore.allDivisions : `${div} Division`}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filtered Destinations Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1D2A22]">
            {t.explore.destinationsCount} ({filteredDestinations.length})
          </h2>
          {(selectedDivision !== 'All' || selectedCategory !== 'All' || searchQuery || onlyVideosFilter) && (
            <button
              onClick={() => {
                setSelectedDivision('All');
                setSelectedCategory('All');
                setSearchQuery('');
                setOnlyVideosFilter(false);
              }}
              className="text-xs text-rose-400 font-semibold hover:underline inline-flex items-center gap-1"
            >
              <FilterX className="w-3.5 h-3.5" />
              {t.explore.clearFilters}
            </button>
          )}
        </div>

        {filteredDestinations.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-3xl glass-panel space-y-3">
            <Compass className="w-12 h-12 text-[#CBD8CE] mx-auto" />
            <h3 className="text-lg font-bold text-[#1D2A22]">{t.explore.noResultsTitle}</h3>
            <p className="text-xs sm:text-sm text-[#6B7B71] max-w-md mx-auto">
              {t.explore.noResultsDesc}
            </p>
            <button
              onClick={() => {
                setSelectedDivision('All');
                setSelectedCategory('All');
                setSearchQuery('');
                setOnlyVideosFilter(false);
              }}
              className="mt-2 min-h-[44px] px-4 py-2 rounded-3xl bg-[#2A523D] hover:bg-[#234533] text-[#F8F6F0] font-medium text-xs hover:bg-emerald-900 transition-colors"
            >
              {t.explore.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredDestinations.map((destination) => {
              const isSaved = isDestinationSaved(destination.id);
              return (
                <div
                  key={destination.id}
                  onClick={() => setSelectedDestination(destination)}
                  className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-[#E8E3D7] hover:border-[#CBD8CE] shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative overflow-hidden">
                    <DestinationVisual destination={destination} aspect="card" />

                    {/* Top-left Badges (SummerEscape style floating tags) */}
                    <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#1D2A22] text-[11px] font-bold shadow-xs">
                        {destination.division}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#C86B4F] text-[11px] font-bold shadow-xs flex items-center gap-0.5">
                        <span>★</span>
                        <span>4.9</span>
                      </span>
                    </div>

                    {/* Top-right Floating Bookmark Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveDestination(destination.id);
                      }}
                      className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1D2A22] backdrop-blur-md flex items-center justify-center shadow-xs transition-all active:scale-90 cursor-pointer"
                      aria-label="Save place"
                    >
                      <Bookmark className={`w-4 h-4 transition-colors ${isSaved ? 'fill-[#C86B4F] text-[#C86B4F]' : 'text-[#6B7B71]'}`} />
                    </button>
                  </div>

                  <div className="p-4 sm:p-5 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      {/* Location & Category Subtitle */}
                      <div className="flex items-center gap-1.5 text-xs text-[#6B7B71] font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#2A523D] shrink-0" />
                        <span className="truncate">{language === 'bn' ? destination.district_bn : destination.district_en}, {destination.division}</span>
                        <span aria-hidden="true">·</span>
                        <span className="shrink-0">{destination.category}</span>
                      </div>

                      {/* Main Title */}
                      <h3 className="text-base sm:text-lg font-bold text-[#1D2A22] group-hover:text-[#2A523D] transition-colors mt-1.5 line-clamp-1">
                        {language === 'bn' ? destination.name_bn : destination.name_en}
                      </h3>
                      <p className="text-xs text-[#566D60] line-clamp-2 mt-1 leading-relaxed">
                        {language === 'bn' ? destination.short_description_bn : destination.short_description_en}
                      </p>
                    </div>

                    {/* Bottom Pricing & Duration Bar */}
                    <div className="pt-3 border-t border-[#F0ECE2] flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-[#6B7B71]">Est.</span>
                        <span className="font-mono text-[#2A523D] font-bold text-xs sm:text-sm">
                          ৳{destination.budget_min_bdt.toLocaleString()} – ৳{destination.budget_max_bdt.toLocaleString()}
                        </span>
                      </div>
                      <span className="text-[#6B7B71] font-medium flex items-center gap-1 shrink-0 text-[11px] bg-[#F2EFE9] px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3 text-[#2A523D]" />
                        {language === 'bn' ? destination.estimated_duration_bn : destination.estimated_duration_en}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
