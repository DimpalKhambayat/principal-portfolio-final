import { ReactNode, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

const PAGE_TITLES: Record<string, string> = {
  '/': 'Dr. Rhea Kapoor | Principal — Veyra Institute of Academic Excellence',
  '/about': 'About Dr. Rhea Kapoor | Principal Portfolio',
  '/vision': 'Academic Vision | Dr. Rhea Kapoor',
  '/leadership': 'Leadership & Initiatives | Dr. Rhea Kapoor',
  '/achievements': 'Achievements & Milestones | Dr. Rhea Kapoor',
  '/contact': 'Contact | Office of the Principal — Dr. Rhea Kapoor',
};

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = PAGE_TITLES[pathname] ?? PAGE_TITLES['/'];
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F4FB] text-[#30263B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#563477] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FFFFFF]"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" key={pathname} className="page-transition flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
