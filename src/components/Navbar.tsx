import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

function MonogramMark() {
  return (
    <span
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#C58B91] bg-[#43275F] font-serif text-[15px] font-semibold tracking-wider text-[#FFFFFF]"
      aria-hidden="true"
    >
      {PROFILE.monogram}
    </span>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (path: string) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 border-b border-[#43275F] bg-[#563477] text-[#FFFFFF] shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Brand Zone */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-[#FFFFFF] transition-opacity hover:opacity-90"
          aria-label="Dr. Rhea Kapoor — Home"
        >
          <MonogramMark />
          <span className="font-serif text-[21px] font-semibold tracking-tight text-[#FFFFFF]">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors duration-200 ${
                  active
                    ? 'text-[#FFFFFF]'
                    : 'text-[#EFE8F6] hover:text-[#E8BDC1]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute right-0 -bottom-[21px] left-0 h-[3px] rounded-t-sm bg-[#C58B91] transition-opacity duration-200 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#A98BCB]/55 bg-[#43275F] text-[#FFFFFF] transition-colors hover:border-[#C58B91] hover:text-[#E8BDC1] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#43275F] bg-[#43275F] px-5 py-4 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#A98BCB]/25">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[46px] items-center justify-between py-2 text-[15px] font-medium transition-colors ${
                      active
                        ? 'text-[#FFFFFF]'
                        : 'text-[#EFE8F6] hover:text-[#E8BDC1]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <span
                        className="h-1.5 w-6 rounded-full bg-[#C58B91]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
