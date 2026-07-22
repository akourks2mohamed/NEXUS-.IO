import React, { useState } from 'react';
import { Category, SocialLinks } from '../types';
import { 
  Gamepad2, Search, Sun, Moon, Menu, X, Send
} from 'lucide-react';

interface NavbarProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
  categories: Category[];
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  socialLinks?: SocialLinks;
}

// Brand SVG Icons
const TikTokIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68a6.34 6.34 0 0 0 10.86 4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-3.04-4.54z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  onToggleDarkMode,
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  socialLinks
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm dark:shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectCategory('All')}>
            <div className="w-9 h-9 rounded-lg bg-orange-600 flex items-center justify-center text-white shadow-lg font-black italic">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-black text-xl tracking-tighter text-slate-900 dark:text-white italic flex items-center gap-1">
                NEXUS<span className="text-orange-500 not-italic">.IO</span>
              </span>
              <span className="block text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 -mt-1">
                Gaming & Mobile Apps Magazine
              </span>
            </div>
          </div>

          {/* Search Bar (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 pointer-events-none" />
            <input 
              type="text"
              placeholder="Search news, games, guides, or redeem codes..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full pl-10 pr-8 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-orange-500 transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange('')}
                className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Social Links & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Social Icons - Top Prominent Header Bar */}
            <div className="flex items-center gap-1.5 sm:gap-2 pr-2 border-r border-slate-200 dark:border-slate-800">
              {socialLinks?.tiktok && (
                <a
                  href={socialLinks.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-white hover:bg-black dark:hover:bg-slate-800 transition-all shadow-xs flex items-center gap-1.5 text-xs font-bold"
                  title="TikTok Official"
                >
                  <TikTokIcon />
                  <span className="hidden xl:inline">TikTok</span>
                </a>
              )}
              {socialLinks?.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-white hover:bg-gradient-to-r hover:from-purple-600 hover:to-pink-600 transition-all shadow-xs flex items-center gap-1.5 text-xs font-bold"
                  title="Instagram Page"
                >
                  <InstagramIcon />
                  <span className="hidden xl:inline">Instagram</span>
                </a>
              )}
              {socialLinks?.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-white hover:bg-blue-600 transition-all shadow-xs flex items-center gap-1.5 text-xs font-bold"
                  title="Facebook Page"
                >
                  <FacebookIcon />
                  <span className="hidden xl:inline">Facebook</span>
                </a>
              )}
              {socialLinks?.telegram && (
                <a
                  href={socialLinks.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 hover:bg-sky-500 hover:text-white transition-all shadow-xs flex items-center gap-1.5 text-xs font-bold border border-sky-500/30"
                  title="Telegram Channel"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Telegram</span>
                </a>
              )}
            </div>

            {/* Dark / Light Mode Toggle Button */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-amber-400 transition-colors border border-slate-200 dark:border-slate-800"
              title="Toggle Dark / Light Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Category Navigation Bar */}
        <nav className="hidden md:flex items-center gap-6 py-2 overflow-x-auto border-t border-slate-200 dark:border-slate-800/80 scrollbar-none text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => onSelectCategory('All')}
            className={`whitespace-nowrap transition-colors py-1 ${
              activeCategory === 'All'
                ? 'text-orange-600 dark:text-orange-400 border-b-2 border-orange-500'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            All Stories
          </button>

          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.name)}
              className={`whitespace-nowrap transition-colors py-1 ${
                activeCategory === cat.name
                  ? 'text-orange-600 dark:text-orange-400 border-b-2 border-orange-500'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 p-4 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3.5 top-3" />
            <input 
              type="text"
              placeholder="Search news & app reviews..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500 block mb-2 px-1">
              Categories
            </span>
            <button
              onClick={() => { onSelectCategory('All'); setMobileMenuOpen(false); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider ${
                activeCategory === 'All' ? 'bg-orange-600 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
              }`}
            >
              All Stories
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => { onSelectCategory(cat.name); setMobileMenuOpen(false); }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider ${
                  activeCategory === cat.name ? 'bg-orange-600 text-white' : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Mobile Social Links */}
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-around text-xs font-bold text-slate-600 dark:text-slate-400">
            {socialLinks?.tiktok && <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1"><TikTokIcon /> TikTok</a>}
            {socialLinks?.instagram && <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1"><InstagramIcon /> Instagram</a>}
            {socialLinks?.facebook && <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1"><FacebookIcon /> Facebook</a>}
            {socialLinks?.telegram && <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" className="text-sky-500 font-bold flex items-center gap-1"><Send className="w-3.5 h-3.5" /> Telegram</a>}
          </div>
        </div>
      )}
    </header>
  );
};
