import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Menu, Search, X } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  children?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#', children: ['Home One', 'Home Two', 'Home Three', 'Home Four'] },
  { label: 'About', href: '#', children: ['About', 'Team', 'Restaurant'] },
  { label: 'Menu', href: '#', children: ['Menu', 'Milk Shake', 'Frappe', 'Boba Tea', 'Slushy'] },
  { label: 'Gallery', href: '#', children: ['Gallery', 'Gallery 02'] },
  { label: 'Blog', href: '#', children: ['Blog Classic', 'Blog Single 02', 'Blog Details', 'Not Found'] },
  { label: 'Contact', href: '#' },
];

const preventNav = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
};

const DesktopNav: React.FC<{ sticky?: boolean }> = ({ sticky = false }) => (
  <nav aria-label={sticky ? 'Sticky Navigation' : 'Primary Navigation'} className="hidden md:flex items-center gap-6 lg:gap-8">
    {NAV_ITEMS.map((item) => (
      <div key={item.label} className="relative group">
        <a
          href={item.href}
          onClick={preventNav}
          className={`inline-flex items-center gap-1 capitalize transition-colors whitespace-nowrap ${
            sticky
              ? `py-3.5 lg:py-5 text-[14.5px] lg:text-[15px] ${
                  item.label === 'Home' ? 'text-[#de9190] font-medium' : 'text-[#444444] hover:text-[#de9190]'
                }`
              : `py-5 lg:py-6 text-[15px] lg:text-[15.5px] ${
                  item.label === 'Home' ? 'text-white font-medium' : 'text-white/95 hover:text-[#de9190]'
                }`
          }`}
        >
          <span>{item.label}</span>
        </a>

        {item.children && (
          <div className="absolute left-0 top-full pt-0 opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50">
            <ul className="w-48 bg-white rounded-md shadow-[0_14px_34px_rgba(0,0,0,0.14)] border border-neutral-100 py-2">
              {item.children.map((sub) => (
                <li key={sub}>
                  <a
                    href="#"
                    onClick={preventNav}
                    className="block px-5 py-2.5 text-[14px] text-[#27272f] hover:text-[#de9190] hover:bg-neutral-50 transition-colors"
                  >
                    {sub}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    ))}
  </nav>
);

const UtilityIcons: React.FC<{ sticky?: boolean; onOpenMobile: () => void }> = ({
  sticky = false,
  onOpenMobile,
}) => {
  const hoverClass = sticky ? 'hover:bg-neutral-100' : 'hover:bg-white/15';
  const colorClass = sticky ? 'text-[#27272f]' : 'text-white';

  return (
    <div className={`flex items-center gap-2 sm:gap-3 ${colorClass}`}>
      <button
        type="button"
        aria-label="Search"
        className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${hoverClass}`}
      >
        <Search className="w-[17px] h-[17px]" />
      </button>

      <button
        type="button"
        aria-label="Menu"
        className={`hidden md:flex w-9 h-9 rounded-full items-center justify-center transition-colors cursor-pointer ${hoverClass}`}
      >
        <Menu className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={onOpenMobile}
        aria-label="Open mobile menu"
        className={`md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${hoverClass}`}
      >
        <Menu className="w-5 h-5" />
      </button>
    </div>
  );
};

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="relative lg:absolute lg:top-0 lg:inset-x-0 z-40 bg-[#222222] lg:bg-transparent lg:pt-3">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="flex justify-center lg:justify-start pt-5 pb-1 lg:py-3 shrink-0">
            <a href="#" onClick={preventNav} aria-label="Foodily Home">
              <img src="/src/assets/images/logo.png" alt="Foodily" className="h-11 sm:h-[52px] w-auto object-contain" />
            </a>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-6 lg:gap-10 w-full lg:w-auto py-2 md:py-0">
            <DesktopNav />
            <div className="flex items-center justify-end w-full md:w-auto">
              <UtilityIcons onOpenMobile={() => setMobileOpen(true)} />
            </div>
          </div>
        </div>
      </header>

      {scrolled && (
        <>
          <header className="fixed top-0 inset-x-0 z-40 bg-white/98 backdrop-blur-sm border-b border-[#e8f1f7] shadow-[0_6px_24px_rgba(0,0,0,0.06)] animate-sticky-in">
            <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center justify-between md:justify-center lg:justify-start py-2.5 lg:py-2 shrink-0">
                <a href="#" onClick={preventNav} aria-label="Foodily Home">
                  <img src="/src/assets/images/logo-small.png" alt="Foodily" className="h-10 sm:h-11 w-auto object-contain" />
                </a>
                <div className="md:hidden">
                  <UtilityIcons sticky onOpenMobile={() => setMobileOpen(true)} />
                </div>
              </div>

              <div className="hidden md:flex items-center justify-between lg:justify-end gap-6 lg:gap-10 w-full lg:w-auto">
                <DesktopNav sticky />
                <UtilityIcons sticky onOpenMobile={() => setMobileOpen(true)} />
              </div>
            </div>
          </header>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="fixed bottom-5 right-5 z-30 w-10 h-10 rounded-full bg-white text-[#de9190] shadow-[0_6px_20px_rgba(0,0,0,0.12)] border border-neutral-100 flex items-center justify-center hover:bg-[#de9190] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        </>
      )}

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-[2px]" onClick={() => setMobileOpen(false)} />
          <nav aria-label="Mobile Menu" className="relative z-10 w-[300px] max-w-full h-full bg-white shadow-2xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100">
              <a
                href="#"
                onClick={(e) => {
                  preventNav(e);
                  setMobileOpen(false);
                }}
              >
                <img src="/src/assets/images/logo-2.png" alt="Foodily" className="h-10 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#27272f] hover:bg-neutral-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 divide-y divide-neutral-100 px-6 py-3">
              {NAV_ITEMS.map((item) => {
                const expanded = openDropdown === item.label;
                return (
                  <div key={item.label} className="py-2">
                    <div className="flex items-center justify-between">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          preventNav(e);
                          setMobileOpen(false);
                        }}
                        className="py-2 text-[15px] font-medium text-[#27272f] hover:text-[#de9190]"
                      >
                        {item.label}
                      </a>
                      {item.children && (
                        <button
                          type="button"
                          onClick={() => setOpenDropdown(expanded ? null : item.label)}
                          aria-label={`Toggle ${item.label} submenu`}
                          className="w-8 h-8 rounded flex items-center justify-center text-neutral-500 hover:bg-neutral-100 cursor-pointer"
                        >
                          <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                    {item.children && expanded && (
                      <ul className="pl-4 pb-2 space-y-1.5 border-l-2 border-[#de9190]/35 ml-1">
                        {item.children.map((sub) => (
                          <li key={sub}>
                            <a
                              href="#"
                              onClick={(e) => {
                                preventNav(e);
                                setMobileOpen(false);
                              }}
                              className="block py-1 text-[13.5px] text-[#5e5e5e] hover:text-[#de9190]"
                            >
                              {sub}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
