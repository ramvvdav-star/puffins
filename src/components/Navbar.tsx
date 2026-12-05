import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { mainNavigation } from '../config/navigation';
import { schoolInfo } from '../config/schoolInfo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      {schoolInfo.announcement.enabled && (
        <div className="bg-navy text-cream px-4 py-2 text-xs sm:text-sm">
          <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="font-medium text-cream/95">{schoolInfo.announcement.text}</span>
            <Link
              to={schoolInfo.announcement.ctaHref}
              className="inline-flex items-center gap-1 font-bold text-sunshine underline underline-offset-4 hover:text-amber-300 transition-colors whitespace-nowrap"
            >
              <span>{schoolInfo.announcement.ctaLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 border-b border-navy/10 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 xl:gap-8">
          {/* Brand Zone: Single clean wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-display font-bold tracking-tight text-navy whitespace-nowrap shrink-0"
          >
            <svg
              viewBox="0 0 40 40"
              className="h-8 w-8 shrink-0"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="19" fill="#FEF3C7" stroke="#132238" strokeWidth="2" />
              <ellipse cx="20" cy="23" rx="11" ry="12" fill="#132238" />
              <ellipse cx="20" cy="24" rx="7.5" ry="9" fill="#FFFBF2" />
              <circle cx="17" cy="18" r="1.5" fill="#132238" />
              <circle cx="23" cy="18" r="1.5" fill="#132238" />
              <path d="M18 20.5L22 20.5L20 23.5Z" fill="#FBBF24" />
            </svg>
            <span>{schoolInfo.name}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-5 text-sm font-semibold text-navy-muted"
          >
            {mainNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-navy ${
                    isActive
                      ? 'text-navy underline decoration-sunshine decoration-2 underline-offset-8'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/admissions"
              className="hidden sm:inline-flex items-center justify-center rounded-xl bg-sunshine px-4 py-2 text-sm font-bold text-navy shadow-xs transition-all duration-200 hover:bg-amber-300 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              Apply for Admission
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy hover:bg-cream-dark transition-colors"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-navy/40 backdrop-blur-xs"
            />
            <motion.aside
              id="mobile-navigation-drawer"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-cream p-6 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-navy/10 pb-4">
                  <span className="font-display text-lg font-bold text-navy">{schoolInfo.name}</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1.5">
                  {mainNavigation.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-sunshine-soft text-navy font-bold'
                            : 'text-navy-muted hover:bg-white hover:text-navy'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="mt-8 space-y-3 border-t border-navy/10 pt-5">
                <Link
                  to="/admissions"
                  className="flex w-full items-center justify-center rounded-xl bg-sunshine px-4 py-3 text-base font-bold text-navy hover:bg-amber-300 transition-colors"
                >
                  Apply for Admission
                </Link>
                <a
                  href={schoolInfo.phone.href}
                  className="flex w-full items-center justify-center rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm font-bold text-navy hover:bg-cream-dark transition-colors"
                >
                  Call {schoolInfo.phone.display}
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
