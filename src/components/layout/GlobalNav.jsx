import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  Bell,
  ChevronDown,
  LogOut,
  User,
  BarChart3,
  Award,
  Settings
} from 'lucide-react';
import { ByteLabMascot } from '../ui/ByteLabMascot.jsx';
import { useAuthStore } from '../../stores/authStore.js';
import { useProgressStore } from '../../stores/progressStore.js';
import { useUIStore } from '../../stores/uiStore.js';
import { getNavigationHierarchy } from '../../content/loader/index.js';

const QR_BANNER_DISMISSED_KEY = 'bytelab_qr_banner_dismissed';

const LEARN_LINKS = [
  { label: '46-Day Python Plan', to: '/courses/python-programming', desc: 'Complete interactive syllabus' },
  { label: 'Unit I: Data Types & Expressions', to: '/courses/python-programming/unit/unit-01' },
  { label: 'Unit II: Control Flow & Functions', to: '/courses/python-programming/unit/unit-02' },
  { label: 'Unit III: Lists, Tuples & Dicts', to: '/courses/python-programming/unit/unit-03' },
  { label: 'Unit IV: Files, Modules & OOP', to: '/courses/python-programming/unit/unit-04' },
  { label: 'Unit V: NumPy & DataFrames', to: '/courses/python-programming/unit/unit-05' },
  { label: 'Course Outcomes (CO1–CO5)', to: '/progress', desc: 'Mastery & completion analytics' }
];

const PRACTICE_LINKS = [
  { label: 'Assessments', to: '/tests', desc: 'Chapter & unit tests' },
  { label: 'Quizzes & Lab Exercises', to: '/practice', desc: 'Hands-on Python playground' },
  { label: 'Leaderboard', to: '/leaderboard', desc: 'Streaks, XP & rankings' }
];

const RESOURCES_LINKS = [
  { label: 'Docs', to: '/docs', desc: 'Platform & runtime guide' },
  { label: 'Blog', to: '/blog', desc: 'Engineering & study articles' },
  { label: 'Updates', to: '/updates', desc: 'Changelog & new features' },
  { label: 'Project QR Generator', to: '/qr-generator', desc: 'Free static QR for projects' }
];

export function GlobalNav() {
  const location = useLocation();
  const { user, isAuthenticated, isGuest, logout } = useAuthStore();
  const { completedChapters } = useProgressStore();
  const { openCmdK, isMobileNavOpen, toggleMobileNav, closeMobileNav } = useUIStore();

  const [bannerDismissed, setBannerDismissed] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(QR_BANNER_DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'learn' | 'practice' | 'resources' | null
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null); // 'learn' | 'practice' | 'resources' | null

  const navRef = useRef(null);

  const isSignedIn = Boolean(isAuthenticated && !isGuest);
  const showBanner = location.pathname === '/' && !bannerDismissed;

  const shortcutLabel = useMemo(() => {
    if (typeof navigator === 'undefined') return 'Ctrl K';
    const platform = navigator.platform || navigator.userAgent || '';
    return /Mac|iPhone|iPad|iPod/i.test(platform) ? '⌘K' : 'Ctrl K';
  }, []);

  const { completedCount, ctaLabel, ctaTo } = useMemo(() => {
    const hierarchy = getNavigationHierarchy('python-programming');
    const coreDays = hierarchy.filter((h) => !h.isSupplementary && /^day-/.test(h.chapterId));
    const completed = coreDays.filter((h) => completedChapters.includes(h.chapterId));
    const count = completed.length;

    if (count === 0) {
      return {
        completedCount: 0,
        ctaLabel: 'Start Plan →',
        ctaTo: '/courses/python-programming'
      };
    }

    const nextIdx = coreDays.findIndex((h) => !completedChapters.includes(h.chapterId));
    const targetIdx = nextIdx === -1 ? coreDays.length - 1 : nextIdx;
    const targetDay = coreDays[targetIdx];
    const dayNum = targetIdx + 1;

    return {
      completedCount: count,
      ctaLabel: `Continue Day ${dayNum} →`,
      ctaTo: `/courses/python-programming/chapter/${targetDay?.chapterId || 'day-01'}`
    };
  }, [completedChapters]);

  const initials = useMemo(() => {
    const name = user?.displayName?.trim();
    if (name) {
      const parts = name.split(/\s+/);
      if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
      return name.slice(0, 2).toUpperCase();
    }
    if (user?.email) return user.email[0].toUpperCase();
    return 'S';
  }, [user]);

  useEffect(() => {
    setActiveDropdown(null);
    setProfileMenuOpen(false);
    setMobileAccordion(null);
    closeMobileNav();
  }, [location.pathname, closeMobileNav]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 4);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDismissBanner = () => {
    setBannerDismissed(true);
    try {
      window.localStorage.setItem(QR_BANNER_DISMISSED_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const toggleDropdown = (name) => {
    setActiveDropdown((prev) => (prev === name ? null : name));
    setProfileMenuOpen(false);
  };

  const toggleAccordion = (name) => {
    setMobileAccordion((prev) => (prev === name ? null : name));
  };

  const isLearnActive =
    location.pathname.startsWith('/courses') || location.pathname.startsWith('/progress');
  const isPracticeActive =
    location.pathname.startsWith('/tests') ||
    location.pathname.startsWith('/practice') ||
    location.pathname.startsWith('/leaderboard');
  const isResourcesActive =
    location.pathname.startsWith('/docs') ||
    location.pathname.startsWith('/blog') ||
    location.pathname.startsWith('/updates') ||
    location.pathname.startsWith('/qr-generator');

  const navTriggerClass = (active) =>
    `h-[64px] inline-flex items-center gap-1 px-1 text-[14px] whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
      active
        ? 'border-[#23251d] text-[#23251d] font-semibold'
        : 'border-transparent text-[#4d4f46] hover:text-[#23251d] font-medium'
    }`;

  return (
    <>
      {showBanner && (
        <div className="w-full h-[36px] bg-[#23251d] text-white text-[12px] flex items-center justify-between px-4 md:px-8 border-b border-[#33342d] select-none z-50">
          <div className="flex-1 flex items-center justify-center min-w-0">
            <Link
              to="/qr-generator"
              className="truncate whitespace-nowrap font-medium text-white hover:underline underline-offset-4"
            >
              New: Free Project QR Generator →
            </Link>
          </div>
          <button
            type="button"
            onClick={handleDismissBanner}
            className="text-[#9b9c92] hover:text-white p-1 ml-2 transition-colors cursor-pointer shrink-0"
            aria-label="Dismiss Announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full h-[64px] bg-[#eeefe9] border-b transition-colors select-none ${
          isScrolled ? 'border-[#bfc1b7]' : 'border-transparent'
        }`}
      >
        <div className="max-w-[1440px] h-full mx-auto px-4 md:px-8 flex items-center justify-between gap-4 whitespace-nowrap">
          {/* Left: Logo + Desktop Text Dropdowns */}
          <div className="flex items-center gap-8 min-w-0">
            <Link
              to="/"
              onClick={closeMobileNav}
              className="flex items-center gap-2.5 text-[#23251d] font-semibold text-[17px] tracking-tight shrink-0 group"
            >
              <ByteLabMascot pose="lab" size={26} />
              <span className="font-display font-bold tracking-tight text-[18px] text-[#23251d]">
                ByteLab
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {/* Learn Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('learn')}
                  aria-expanded={activeDropdown === 'learn'}
                  className={navTriggerClass(isLearnActive)}
                >
                  <span>Learn</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      activeDropdown === 'learn' ? 'rotate-180 text-[#23251d]' : 'text-[#6c6e63]'
                    }`}
                  />
                </button>

                {activeDropdown === 'learn' && (
                  <div className="absolute top-[calc(100%+4px)] left-0 w-[300px] bg-white rounded-[6px] border border-[#bfc1b7] p-2 space-y-0.5 z-50">
                    {LEARN_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 rounded-[6px] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <div className="text-[13px] font-medium text-[#23251d]">{item.label}</div>
                        {item.desc && (
                          <div className="text-[11px] text-[#6c6e63] mt-0.5">{item.desc}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Practice Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('practice')}
                  aria-expanded={activeDropdown === 'practice'}
                  className={navTriggerClass(isPracticeActive)}
                >
                  <span>Practice</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      activeDropdown === 'practice' ? 'rotate-180 text-[#23251d]' : 'text-[#6c6e63]'
                    }`}
                  />
                </button>

                {activeDropdown === 'practice' && (
                  <div className="absolute top-[calc(100%+4px)] left-0 w-[260px] bg-white rounded-[6px] border border-[#bfc1b7] p-2 space-y-0.5 z-50">
                    {PRACTICE_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 rounded-[6px] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <div className="text-[13px] font-medium text-[#23251d]">{item.label}</div>
                        {item.desc && (
                          <div className="text-[11px] text-[#6c6e63] mt-0.5">{item.desc}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Resources Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('resources')}
                  aria-expanded={activeDropdown === 'resources'}
                  className={navTriggerClass(isResourcesActive)}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      activeDropdown === 'resources' ? 'rotate-180 text-[#23251d]' : 'text-[#6c6e63]'
                    }`}
                  />
                </button>

                {activeDropdown === 'resources' && (
                  <div className="absolute top-[calc(100%+4px)] left-0 w-[260px] bg-white rounded-[6px] border border-[#bfc1b7] p-2 space-y-0.5 z-50">
                    {RESOURCES_LINKS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setActiveDropdown(null)}
                        className="block px-3 py-2 rounded-[6px] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <div className="text-[13px] font-medium text-[#23251d]">{item.label}</div>
                        {item.desc && (
                          <div className="text-[11px] text-[#6c6e63] mt-0.5">{item.desc}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {/* Direct Link: Project QR Generator for 1-click easy access */}
              <Link
                to="/qr-generator"
                className={navTriggerClass(location.pathname.startsWith('/qr-generator'))}
              >
                <span>Project QR</span>
              </Link>
            </nav>
          </div>

          {/* Right: Desktop Controls */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={openCmdK}
              className="flex items-center gap-3 px-3 py-1.5 rounded-[6px] bg-white border border-[#bfc1b7] hover:border-[#23251d] text-[#4d4f46] hover:text-[#23251d] transition-colors cursor-pointer text-[13px]"
              title={`Search (${shortcutLabel})`}
            >
              <span className="flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5 text-[#6c6e63]" />
                <span>Search</span>
              </span>
              <kbd className="bg-[#e5e7e0] text-[#23251d] px-1.5 py-0.5 rounded-[2px] text-[10px] font-mono font-semibold border border-[#bfc1b7]">
                {shortcutLabel}
              </kbd>
            </button>

            {isSignedIn ? (
              <>
                <Link
                  to="/updates"
                  aria-label="Platform Updates"
                  className="relative p-2 text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60 rounded-[6px] transition-colors"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#cd4239]" />
                </Link>

                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setProfileMenuOpen((prev) => !prev)}
                    aria-expanded={profileMenuOpen}
                    className="flex items-center gap-1.5 p-1 pr-2 rounded-full border border-[#bfc1b7] hover:border-[#23251d] bg-white transition-colors cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#23251d] text-white flex items-center justify-center text-[11px] font-bold">
                      {initials}
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-[#6c6e63]" />
                  </button>

                  {profileMenuOpen && (
                    <div className="absolute right-0 top-[calc(100%+8px)] w-[210px] bg-white rounded-[6px] border border-[#bfc1b7] p-1.5 space-y-0.5 z-50">
                      <div className="px-3 py-2 border-b border-[#dcdfd2]">
                        <div className="text-[13px] font-semibold text-[#23251d] truncate">
                          {user?.displayName || 'Student'}
                        </div>
                        <div className="text-[11px] text-[#6c6e63] truncate">
                          {user?.email || 'Signed in'}
                        </div>
                      </div>

                      <Link
                        to="/progress"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-[6px] text-[13px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <BarChart3 className="w-3.5 h-3.5 text-[#6c6e63]" />
                        <span>My Progress</span>
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-[6px] text-[13px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <Award className="w-3.5 h-3.5 text-[#6c6e63]" />
                        <span>Certificates</span>
                      </Link>

                      <Link
                        to="/profile"
                        onClick={() => setProfileMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-[6px] text-[13px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60 transition-colors"
                      >
                        <Settings className="w-3.5 h-3.5 text-[#6c6e63]" />
                        <span>Settings</span>
                      </Link>

                      <div className="border-t border-[#dcdfd2] pt-1 mt-1">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setProfileMenuOpen(false);
                          }}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-[6px] text-[13px] text-[#cd4239] hover:bg-[#f7d6d3]/60 transition-colors text-left cursor-pointer"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Sign out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  to={ctaTo}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-[#f7a501] active:bg-[#dd9001] text-[#23251d] text-[13px] font-bold transition-colors whitespace-nowrap"
                >
                  {ctaLabel}
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-[13px] font-medium text-[#4d4f46] hover:text-[#23251d] transition-colors px-2 py-1 whitespace-nowrap"
                >
                  Sign in
                </Link>
                <Link
                  to={ctaTo}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-[#f7a501] active:bg-[#dd9001] text-[#23251d] text-[13px] font-bold transition-colors whitespace-nowrap"
                >
                  {completedCount > 0 ? ctaLabel : 'Start Plan →'}
                </Link>
              </>
            )}
          </div>

          {/* Right: Mobile Controls (< 1024px) */}
          <div className="flex lg:hidden items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={openCmdK}
              className="p-2 text-[#23251d] hover:bg-[#e5e7e0]/60 rounded-[6px] transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={toggleMobileNav}
              className="p-2 text-[#23251d] hover:bg-[#e5e7e0]/60 rounded-[6px] transition-colors cursor-pointer"
              aria-label="Toggle Navigation"
              aria-expanded={isMobileNavOpen}
            >
              {isMobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu */}
      {isMobileNavOpen && (
        <div
          className={`fixed inset-0 ${
            showBanner ? 'top-[100px]' : 'top-[64px]'
          } z-50 bg-[#eeefe9] lg:hidden overflow-y-auto flex flex-col justify-between p-5`}
        >
          <div className="space-y-2">
            {/* Learn Accordion */}
            <div className="border-b border-[#bfc1b7]/70 pb-2">
              <button
                type="button"
                onClick={() => toggleAccordion('learn')}
                className="w-full flex items-center justify-between py-3 text-[15px] font-semibold text-[#23251d] cursor-pointer"
              >
                <span>Learn</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6c6e63] transition-transform duration-150 ${
                    mobileAccordion === 'learn' ? 'rotate-180 text-[#23251d]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'learn' && (
                <div className="pl-2 pb-2 space-y-1">
                  {LEARN_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMobileNav}
                      className="block py-2 px-3 rounded-[6px] text-[14px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Practice Accordion */}
            <div className="border-b border-[#bfc1b7]/70 pb-2">
              <button
                type="button"
                onClick={() => toggleAccordion('practice')}
                className="w-full flex items-center justify-between py-3 text-[15px] font-semibold text-[#23251d] cursor-pointer"
              >
                <span>Practice</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6c6e63] transition-transform duration-150 ${
                    mobileAccordion === 'practice' ? 'rotate-180 text-[#23251d]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'practice' && (
                <div className="pl-2 pb-2 space-y-1">
                  {PRACTICE_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMobileNav}
                      className="block py-2 px-3 rounded-[6px] text-[14px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Resources Accordion */}
            <div className="border-b border-[#bfc1b7]/70 pb-2">
              <button
                type="button"
                onClick={() => toggleAccordion('resources')}
                className="w-full flex items-center justify-between py-3 text-[15px] font-semibold text-[#23251d] cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6c6e63] transition-transform duration-150 ${
                    mobileAccordion === 'resources' ? 'rotate-180 text-[#23251d]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'resources' && (
                <div className="pl-2 pb-2 space-y-1">
                  {RESOURCES_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={closeMobileNav}
                      className="block py-2 px-3 rounded-[6px] text-[14px] text-[#4d4f46] hover:text-[#23251d] hover:bg-[#e5e7e0]/60"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Auth / Profile Section */}
          <div className="pt-6 border-t border-[#bfc1b7] space-y-3">
            {isSignedIn ? (
              <>
                <div className="flex items-center gap-3 px-2 py-1">
                  <div className="w-9 h-9 rounded-full bg-[#23251d] text-white flex items-center justify-center text-[13px] font-bold shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-semibold text-[#23251d] truncate">
                      {user?.displayName || 'Student'}
                    </div>
                    <div className="text-[12px] text-[#6c6e63] truncate">
                      {user?.email || 'Signed in'}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/progress"
                    onClick={closeMobileNav}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[6px] border border-[#bfc1b7] bg-white text-[13px] font-medium text-[#23251d]"
                  >
                    <BarChart3 className="w-4 h-4 text-[#6c6e63]" />
                    <span>My Progress</span>
                  </Link>
                  <Link
                    to="/profile"
                    onClick={closeMobileNav}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[6px] border border-[#bfc1b7] bg-white text-[13px] font-medium text-[#23251d]"
                  >
                    <User className="w-4 h-4 text-[#6c6e63]" />
                    <span>Profile</span>
                  </Link>
                </div>
                <Link
                  to={ctaTo}
                  onClick={closeMobileNav}
                  className="block w-full text-center py-3 rounded-full bg-[#f7a501] active:bg-[#dd9001] text-[#23251d] text-[14px] font-bold"
                >
                  {ctaLabel}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    closeMobileNav();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 text-[14px] font-medium text-[#cd4239] hover:bg-[#f7d6d3]/60 rounded-[6px] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign out</span>
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2.5">
                <Link
                  to={ctaTo}
                  onClick={closeMobileNav}
                  className="w-full text-center py-3 rounded-full bg-[#f7a501] active:bg-[#dd9001] text-[#23251d] text-[14px] font-bold"
                >
                  {completedCount > 0 ? ctaLabel : 'Start Plan →'}
                </Link>
                <Link
                  to="/login"
                  onClick={closeMobileNav}
                  className="w-full text-center py-2.5 text-[14px] font-medium text-[#4d4f46] hover:text-[#23251d]"
                >
                  Sign in
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
