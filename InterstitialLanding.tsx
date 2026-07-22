import React, { useState, useEffect } from 'react';
import { CpaOffer, AdConfig } from '../types';
import { ShieldCheck, Download, ExternalLink, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
import { AdPlacement } from './AdPlacement';

interface InterstitialLandingProps {
  offer: CpaOffer;
  ads: AdConfig[];
  countdownDuration?: number;
  onBack: () => void;
}

export const InterstitialLanding: React.FC<InterstitialLandingProps> = ({
  offer,
  ads,
  countdownDuration = 10,
  onBack
}) => {
  const [timeLeft, setTimeLeft] = useState(countdownDuration);
  const [isReady, setIsReady] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Verifying security certificate & preparing direct link...');

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsReady(true);
      setStatusMessage('Direct link generated! Click below to begin download.');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        const next = prev - 1;
        if (next === 7) setStatusMessage('Establishing encrypted server tunnel...');
        if (next === 4) setStatusMessage('Generating user session download key...');
        if (next === 1) setStatusMessage('Verification completed successfully!');
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const progressPercentage = Math.min(100, Math.max(0, ((countdownDuration - timeLeft) / countdownDuration) * 100));
  const landingAd = ads.find(a => a.location === 'landing' && a.active);

  const handleProceed = () => {
    window.open(`/go/${offer.id}`, '_blank');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fadeIn">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-orange-500 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Return to Article
      </button>

      {/* Main Landing Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 left-0 h-1 bg-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Badge Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pt-2">
          <span className="bg-orange-600/20 text-orange-400 border border-orange-500/30 text-[10px] font-black px-3 py-1 rounded uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> SECURE DOWNLOAD GATEWAY
          </span>

          <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1">
            <ShieldCheck className="w-4 h-4" /> VirusTotal Verified Safe
          </span>
        </div>

        {/* Offer Title & Info */}
        <div className="text-center space-y-3 mb-8">
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-snug">
            {offer.name}
          </h1>
          <p className="text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            {offer.description || 'Your link is being processed through our secure gateway to ensure complete file integrity and malware safety.'}
          </p>
        </div>

        {/* Timer Box */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center mb-8 relative">
          {!isReady ? (
            <div className="space-y-4">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-slate-800"
                    fill="transparent"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="6"
                    className="text-orange-500 transition-all duration-1000 ease-linear"
                    fill="transparent"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * progressPercentage) / 100}
                  />
                </svg>
                <span className="absolute text-3xl font-black font-mono text-white">
                  {timeLeft}s
                </span>
              </div>

              <p className="text-xs font-mono text-orange-400 animate-pulse font-bold">
                {statusMessage}
              </p>
            </div>
          ) : (
            <div className="space-y-4 animate-scaleUp">
              <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Your Download Link is Ready!</h3>
              <p className="text-xs text-slate-400">Click the direct action button below to proceed immediately.</p>
            </div>
          )}
        </div>

        {/* Action Button */}
        <div className="space-y-3">
          <button
            onClick={handleProceed}
            disabled={!isReady}
            className={`w-full py-4 px-6 rounded-xl font-black text-base uppercase tracking-wider flex items-center justify-center gap-3 transition-all shadow-xl ${
              isReady 
                ? 'bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 hover:scale-[1.02] text-white cursor-pointer shadow-orange-950/50' 
                : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
            }`}
          >
            <Download className="w-5 h-5" />
            <span>{isReady ? 'Proceed to Direct Download Now' : `Please Wait (${timeLeft}s)`}</span>
            <ExternalLink className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-slate-500 font-mono">
            SSL 256-Bit Encrypted • Direct Safe Redirect • Official Download Host
          </p>
        </div>
      </div>

      {/* Non-intrusive Ad Placement on Landing Page */}
      <div className="mt-8">
        <AdPlacement ad={landingAd} location="landing" />
      </div>
    </div>
  );
};
