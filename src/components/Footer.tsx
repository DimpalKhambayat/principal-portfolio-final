import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_LINKS, NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#43275F] bg-[#563477] text-[#FFFFFF]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#C58B91] bg-[#43275F] font-serif text-base font-semibold tracking-wider text-[#FFFFFF]"
                aria-hidden="true"
              >
                {PROFILE.monogram}
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold leading-none text-[#FFFFFF]">
                  {PROFILE.name}
                </p>
                <p className="mt-1 text-xs text-[#E7DCF2]">
                  {PROFILE.designation} · {PROFILE.institution}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md font-serif text-lg italic leading-relaxed text-[#F8F4FB]">
              “{PROFILE.tagline}”
            </p>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-[#E7DCF2]">
              {FOOTER_LINKS.disclaimer}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#FFFFFF]">
              Portfolio Navigation
            </h2>
            <div className="mt-2 h-[2px] w-8 rounded-full bg-[#C58B91]" aria-hidden="true" />
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-block text-sm text-[#EFE8F6] transition-colors duration-200 hover:text-[#E8BDC1]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Project Credits & Incubation Links */}
          <div className="lg:col-span-4">
            <h2 className="font-serif text-lg font-medium text-[#FFFFFF]">
              Project Credits
            </h2>
            <div className="mt-2 h-[2px] w-8 rounded-full bg-[#C58B91]" aria-hidden="true" />
            <div className="mt-4 space-y-5 text-sm">
              <div>
                <p className="text-xs text-[#D9C7EA]">Developed by</p>
                <p className="mt-0.5 font-medium text-[#FFFFFF]">
                  {FOOTER_LINKS.developerName}
                </p>
                <a
                  href={FOOTER_LINKS.developerPortfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 break-all text-xs text-[#FFFFFF] underline decoration-[#C58B91] underline-offset-4 transition-colors duration-200 hover:text-[#E8BDC1]"
                >
                  <span>My Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="border-t border-[#A98BCB]/35 pt-4">
                <p className="font-medium text-[#FFFFFF]">
                  {FOOTER_LINKS.incubationCentre}
                </p>
                <a
                  href={FOOTER_LINKS.incubationWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs text-[#FFFFFF] underline decoration-[#C58B91] underline-offset-4 transition-colors duration-200 hover:text-[#E8BDC1]"
                >
                  <span>Incubation Centre Website</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-[#A98BCB]/35 pt-6 text-xs text-[#EFE8F6] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-numeric">{FOOTER_LINKS.copyright}</p>
          <p className="text-[#D9C7EA]">
            Fictional institutional portfolio · No real-world credentials claimed
          </p>
        </div>
      </div>
    </footer>
  );
}
