import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight, Calendar } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from './BrandLogo';
import { TREATMENTS } from '../data/treatments';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setTreatmentsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setTreatmentsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-[13px] tracking-[0.04em] transition-colors duration-200 ${
      isActive ? 'text-[#26372E] font-medium' : 'text-[#747B73] hover:text-[#26372E]'
    }`;

  return (
    <header className="w-full z-40">
      {/* Section 1: Slim Announcement Bar */}
      <div className="bg-[#26372E] text-[#E6DED1] px-4 py-2 text-center text-[11px] sm:text-xs tracking-[0.06em]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>Your journey to thoughtful skin and hair care begins here.</span>
          <span className="hidden sm:inline text-[#C7AE87]">·</span>
          <span className="text-[#C7AE87] uppercase tracking-[0.14em] text-[10px]">
            Portfolio Demo by Dynamix Networks
          </span>
        </span>
      </div>

      {/* Section 2: Sticky Navigation */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'fixed top-0 left-0 right-0 z-50 bg-[#F7F6F1]/92 backdrop-blur-md border-b border-[#26372E]/10 shadow-[0_8px_30px_-15px_rgba(38,55,46,0.12)]'
            : 'relative bg-[#F7F6F1] border-b border-[#26372E]/8'
        }`}
      >
        <nav
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-20"
          aria-label="Primary Navigation"
        >
          <BrandLogo />

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>About</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            {/* Treatments Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setTreatmentsOpen(true)}
              onMouseLeave={() => setTreatmentsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setTreatmentsOpen((prev) => !prev)}
                aria-expanded={treatmentsOpen}
                className={`inline-flex items-center gap-1 py-1 text-[13px] tracking-[0.04em] transition-colors ${
                  location.pathname.startsWith('/treatments')
                    ? 'text-[#26372E] font-medium'
                    : 'text-[#747B73] hover:text-[#26372E]'
                }`}
              >
                <span>Treatments</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    treatmentsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {treatmentsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[480px] z-50"
                  >
                    <div className="rounded-2xl border border-[#26372E]/10 bg-[#F7F6F1] p-5 shadow-[0_24px_60px_-15px_rgba(38,55,46,0.18)]">
                      <div className="flex items-center justify-between border-b border-[#E6DED1] pb-3 mb-3">
                        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#71816C]">
                          Areas of Care
                        </span>
                        <Link
                          to="/treatments"
                          className="text-xs font-medium text-[#26372E] hover:text-[#71816C] inline-flex items-center gap-1"
                        >
                          View all 8 <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {TREATMENTS.map((item) => (
                          <Link
                            key={item.slug}
                            to={`/treatments/${item.slug}`}
                            className="rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-[#EDEFE8]"
                          >
                            <p className="text-[13px] font-medium text-[#26372E]">{item.title}</p>
                            <p className="text-[11px] text-[#747B73]">{item.category}</p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/specialists" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Specialists</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/gallery" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Gallery</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/resources" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Resources</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Contact</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#71816C]"
                    />
                  )}
                </>
              )}
            </NavLink>
          </div>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#26372E] pl-5 pr-2 py-2 text-xs font-medium tracking-[0.06em] text-[#F7F6F1] transition-all duration-300 hover:bg-[#71816C] group"
            >
              <span>Book Appointment</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F6F1] text-[#26372E] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#26372E]/15 text-[#26372E]"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      {/* Spacer when sticky */}
      {isScrolled && <div className="h-20" />}

      {/* Mobile Slide-Out Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#26372E]/40 backdrop-blur-xs lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="ml-auto flex h-full w-full max-w-sm flex-col justify-between bg-[#F7F6F1] p-6 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E6DED1] pb-5">
                  <BrandLogo />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#26372E]/15 text-[#26372E]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col space-y-1">
                  <Link to="/" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    Home
                  </Link>
                  <Link to="/about" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    About Us
                  </Link>

                  <div>
                    <button
                      type="button"
                      onClick={() => setMobileTreatmentsOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]"
                    >
                      <span>Treatments</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${
                          mobileTreatmentsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileTreatmentsOpen && (
                      <div className="ml-3 mt-1 space-y-1 border-l border-[#E6DED1] pl-3">
                        <Link
                          to="/treatments"
                          className="block rounded-lg px-3 py-2 text-sm font-medium text-[#71816C]"
                        >
                          All Treatments
                        </Link>
                        {TREATMENTS.map((t) => (
                          <Link
                            key={t.slug}
                            to={`/treatments/${t.slug}`}
                            className="block rounded-lg px-3 py-1.5 text-sm text-[#27312C] hover:bg-[#EDEFE8]"
                          >
                            {t.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link to="/specialists" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    Our Specialists
                  </Link>
                  <Link to="/gallery" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    Gallery
                  </Link>
                  <Link to="/resources" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    Patient Resources
                  </Link>
                  <Link to="/contact" className="rounded-xl px-3 py-3 text-base font-medium text-[#26372E] hover:bg-[#EDEFE8]">
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-[#E6DED1] pt-6">
                <Link
                  to="/book-appointment"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#26372E] px-6 py-3.5 text-sm font-medium text-[#F7F6F1]"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book Appointment (Demo)</span>
                </Link>
                <p className="text-center text-[11px] text-[#747B73]">
                  Fictional demonstration clinic by Dynamix Networks.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
