import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { Compass, Calendar, ShieldCheck, ArrowRight, X } from 'lucide-react';

export const OnboardingModal: React.FC = () => {
  const { language, t } = useLanguage();
  const { showOnboarding, dismissOnboarding } = useApp();
  const [currentStep, setCurrentStep] = useState(0);

  if (!showOnboarding) return null;

  const steps = [
    {
      icon: <Compass className="w-10 h-10 text-[#2A523D]" />,
      title: t.onboarding.step1Title,
      desc: t.onboarding.step1Desc,
      tag: 'Local-First Discovery',
    },
    {
      icon: <Calendar className="w-10 h-10 text-amber-400" />,
      title: t.onboarding.step2Title,
      desc: t.onboarding.step2Desc,
      tag: 'BDT ৳ Budget Estimates',
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-teal-400" />,
      title: t.onboarding.step3Title,
      desc: t.onboarding.step3Desc,
      tag: 'Verified Provenance',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#FAF8F3] text-[#1D2A22] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E8E3D7] space-y-6">
        <button
          onClick={dismissOnboarding}
          className="absolute top-4 right-4 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#6B7B71] hover:text-[#1D2A22]"
          aria-label="Skip onboarding"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Lockup */}
        <div className="text-center space-y-1 pt-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-3xl bg-[#E5EDE7] text-[#2A523D] border border-[#CBD8CE] mb-2 shadow-sm">
            <Compass className="w-8 h-8 text-[#2A523D]" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D2A22]">
            {t.appName}
          </h2>
          <p className="text-xs sm:text-sm text-[#566D60] font-medium">
            {t.appTagline}
          </p>
        </div>

        {/* Carousel Slide */}
        <div className="p-5 rounded-3xl bg-white border border-[#E8E3D7] shadow-sm space-y-3 min-h-[160px] flex flex-col justify-center">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono tracking-widest uppercase font-semibold text-[#2A523D]">
              {steps[currentStep].tag}
            </span>
            <span className="text-xs font-mono text-[#6B7B71]">
              {currentStep + 1} / {steps.length}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-[#1D2A22]">
            {steps[currentStep].title}
          </h3>
          <p className="text-xs sm:text-sm text-[#566D60] leading-relaxed">
            {steps[currentStep].desc}
          </p>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentStep(i)}
              className={`h-2 rounded-full transition-all ${
                currentStep === i ? 'w-6 bg-[#2A523D]' : 'w-2 bg-[#CBD8CE]'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="space-y-2 pt-2">
          {currentStep < steps.length - 1 ? (
            <div className="flex items-center gap-2">
              <button
                onClick={dismissOnboarding}
                className="w-1/3 min-h-[44px] py-2.5 rounded-full text-xs font-semibold text-[#6B7B71] hover:text-[#1D2A22]"
              >
                {t.onboarding.skipBtn}
              </button>
              <button
                onClick={() => setCurrentStep(currentStep + 1)}
                className="w-2/3 min-h-[44px] py-2.5 rounded-full bg-[#2A523D] hover:bg-[#234533] text-[#F8F6F0] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={dismissOnboarding}
              className="w-full min-h-[44px] py-3 rounded-full bg-[#2A523D] hover:bg-[#234533] text-[#F8F6F0] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>{t.onboarding.startBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
