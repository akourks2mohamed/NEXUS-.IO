import React from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

interface LegalPagesModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalPagesModal: React.FC<LegalPagesModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-[999] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
      <div className="max-w-2xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 text-slate-800 dark:text-slate-100 shadow-2xl relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg bg-slate-100 dark:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase text-slate-900 dark:text-white">Privacy Policy</h2>
                <p className="text-xs text-slate-500">Last updated: July 2026</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              At <strong>NEXUS GAMING</strong>, accessible from our publication website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by NEXUS GAMING and how we use it.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Log Files & Analytics</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              NEXUS GAMING follows a standard procedure of using log files and Google Analytics. These files log visitors when they visit websites. The information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and number of clicks.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Cookies and Web Beacons</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Like any other website, NEXUS GAMING uses 'cookies'. These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Third Party Advertisers</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Third-party ad servers or ad networks uses technologies like cookies, JavaScript, or Web Beacons that are used in their respective advertisements and links that appear on NEXUS GAMING, which are sent directly to users' browser.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black uppercase text-slate-900 dark:text-white">Terms of Service</h2>
                <p className="text-xs text-slate-500">Last updated: July 2026</p>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Welcome to <strong>NEXUS GAMING</strong>! These terms and conditions outline the rules and regulations for the use of NEXUS GAMING's Website.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Intellectual Property Rights</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Other than the content you own, under these Terms, NEXUS GAMING and/or its licensors own all the intellectual property rights and materials contained in this Website.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Download Guidelines & Disclaimer</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              All gaming guides, hardware tools, and utility recommendations are provided for informational and educational purposes. Files linked are verified for virus safety through automated gateway checks.
            </p>

            <h3 className="text-base font-bold text-slate-900 dark:text-white pt-2">Limitation of Liability</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              In no event shall NEXUS GAMING, nor any of its officers, directors, and employees, be held liable for anything arising out of or in any way connected with your use of this Website.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs py-2 px-5 rounded-xl shadow"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
