import React, { useEffect, useState } from 'react';
import { ShieldAlert, RefreshCw, Lock } from 'lucide-react';

interface AdBlockDetectorProps {
  enabled?: boolean;
}

export const AdBlockDetector: React.FC<AdBlockDetectorProps> = ({ enabled = true }) => {
  const [adBlockDetected, setAdBlockDetected] = useState(false);
  const [checking, setChecking] = useState(false);

  const checkAdBlocker = () => {
    if (!enabled) {
      setAdBlockDetected(false);
      return;
    }

    setChecking(true);

    // Create a decoy ad element
    const bait = document.createElement('div');
    bait.className = 'adsbygoogle ad-placement ad-banner doubleclick';
    bait.style.position = 'absolute';
    bait.style.top = '-9999px';
    bait.style.left = '-9999px';
    bait.style.height = '10px';
    bait.style.width = '10px';
    document.body.appendChild(bait);

    setTimeout(() => {
      const isBlocked = 
        bait.offsetHeight === 0 || 
        bait.offsetWidth === 0 || 
        bait.clientHeight === 0 ||
        window.getComputedStyle(bait).display === 'none' ||
        window.getComputedStyle(bait).visibility === 'hidden';

      document.body.removeChild(bait);
      
      // Also try fetching a common ad domain
      fetch('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js', {
        method: 'HEAD',
        mode: 'no-cors'
      }).then(() => {
        setAdBlockDetected(isBlocked);
        setChecking(false);
      }).catch(() => {
        setAdBlockDetected(true);
        setChecking(false);
      });
    }, 300);
  };

  useEffect(() => {
    checkAdBlocker();
  }, [enabled]);

  if (!adBlockDetected || !enabled) return null;

  return (
    <div className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-red-500/40 rounded-2xl p-6 sm:p-8 text-center text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-red-600 via-orange-500 to-red-600 animate-pulse"></div>

        <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center justify-center mx-auto mb-5 text-red-500 shadow-inner">
          <ShieldAlert className="w-9 h-9" />
        </div>

        <h2 className="text-2xl font-black text-white mb-2 tracking-tight">
          AdBlocker Detected
        </h2>

        <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium">
          Please disable your ad blocker to continue reading articles and accessing free downloads. Our publication is 100% free and relies on non-intrusive ads to support our editorial staff.
        </p>

        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 text-xs text-slate-400 space-y-2 mb-6 text-left font-mono">
          <div className="flex items-center gap-2 text-slate-300 font-bold">
            <Lock className="w-4 h-4 text-orange-400" /> How to disable AdBlock:
          </div>
          <p>1. Click your AdBlock extension icon in your browser toolbar.</p>
          <p>2. Select "Pause on this site" or "Don't run on pages on this domain".</p>
          <p>3. Click the re-check button below to refresh.</p>
        </div>

        <button
          onClick={checkAdBlocker}
          disabled={checking}
          className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 text-white font-black text-sm py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} />
          <span>{checking ? 'Re-checking AdBlocker...' : 'I Have Disabled AdBlocker - Continue'}</span>
        </button>
      </div>
    </div>
  );
};
