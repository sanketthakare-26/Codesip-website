import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { name: 'Home', target: '#home' },
  {
    name: 'Services',
    target: '#services',
    dropdown: [
      { name: 'Website & Application Development', target: '#services' },
      { name: 'Final Year Project', target: '#services' },
      { name: 'Manpower Supply (Vendor)', target: '#services' },
    ],
  },
  {
    name: 'Internships',
    target: '#services',
    dropdown: [
      { type: 'header', name: 'Engineering' },
      { name: 'Frontend Development', target: '#services' },
      { name: 'Backend Development', target: '#services' },
      { name: 'Full Stack Development', target: '#services' },
      { name: 'AI & Machine Learning', target: '#services' },
      { name: 'Data Science & Analytics', target: '#services' },
      { type: 'header', name: 'Management' },
      { name: 'MBA Internship', target: '#services' },
      { name: 'Finance', target: '#services' },
      { name: 'Marketing', target: '#services' },
    ],
  },
  {
    name: 'Careers',
    target: '#team',
    dropdown: [{ name: 'Openings', target: '#team' }],
  },
  { name: 'MOUs & Collabs', target: '#colleges' },
  { name: 'Contact', target: '#contact' },
];

export function Navbar({ onReplayIntro }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('');

  const scrollToSection = (e, target) => {
    e.preventDefault();
    setMobileOpen(false);
    setOpenDropdown('');
    if (target === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(target);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 top-0 bg-primary/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 flex items-center pr-6">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="flex items-center gap-3 hover:opacity-90 transition-opacity duration-300"
            >
              <img
                src="/assets/logo.jpg"
                alt="CodeSip"
                className="h-8 md:h-10 w-auto object-contain rounded-md shadow-[0_0_10px_rgba(255,255,255,0.1)]"
              />
              <span className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary to-accent tracking-tight font-heading hidden sm:block">
                Codesip Technology
              </span>
            </a>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {NAV_ITEMS.map((item) =>
                item.dropdown ? (
                  <div key={item.name} className="relative group">
                    <a
                      href={item.target}
                      onClick={(e) => scrollToSection(e, item.target)}
                      className="relative px-3 py-2 rounded-md text-[15px] font-medium text-gray-300 hover:text-white transition-colors duration-300"
                    >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
                    </a>
                    <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-300 absolute left-0 mt-3 w-56 rounded-2xl border border-white/10 bg-[#09101f] shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl overflow-hidden py-2">
                      {item.dropdown.map((sub) =>
                        sub.type === 'header' ? (
                          <div
                            key={sub.name}
                            className="px-4 py-2 text-xs font-bold tracking-wider text-accent uppercase mt-1 flex items-center gap-2 first:mt-0 opacity-90 border-b border-white/5 pb-1 mb-1"
                          >
                            {sub.name}
                          </div>
                        ) : (
                          <a
                            key={sub.name}
                            href={sub.target}
                            onClick={(e) => scrollToSection(e, sub.target)}
                            className="block px-4 py-2 text-[14px] text-gray-300 hover:bg-white/5 hover:text-white transition-colors"
                          >
                            {sub.name}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                ) : (
                  <a
                    key={item.name}
                    href={item.target}
                    onClick={(e) => scrollToSection(e, item.target)}
                    className="relative group px-3 py-2 rounded-md text-[15px] font-medium text-gray-300 hover:text-white transition-colors duration-300"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
                  </a>
                )
              )}
            </div>
          </div>

          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(!mobileOpen);
                setOpenDropdown('');
              }}
              aria-label="Toggle Menu"
              className="text-gray-300 hover:text-white focus:outline-none p-2 rounded-md hover:bg-white/5 transition-colors"
            >
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden bg-[#09101f]/95 backdrop-blur-xl border-b border-white/10 ${
          mobileOpen ? 'max-h-[80vh] overflow-y-auto py-4' : 'max-h-0'
        }`}
      >
        <div className="px-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <div key={item.name} className="block">
              <div className="flex items-center justify-between">
                <a
                  href={item.target}
                  onClick={(e) => {
                    if (!item.dropdown) {
                      scrollToSection(e, item.target);
                    } else {
                      e.preventDefault();
                      setOpenDropdown(openDropdown === item.name ? '' : item.name);
                    }
                  }}
                  className="block py-3 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-md px-3 transition-colors flex-grow"
                >
                  {item.name}
                </a>
                {item.dropdown && (
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(openDropdown === item.name ? '' : item.name)}
                    className="p-3 text-gray-400 hover:text-white focus:outline-none"
                    aria-label={`Toggle ${item.name} submenu`}
                  >
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${
                        openDropdown === item.name ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                )}
              </div>
              {item.dropdown && openDropdown === item.name && (
                <div className="pl-6 pb-2 space-y-1 border-l-2 border-white/10 ml-3">
                  {item.dropdown.map((sub) =>
                    sub.type === 'header' ? (
                      <div
                        key={sub.name}
                        className="py-2 text-xs font-bold text-accent uppercase tracking-wider mt-2 opacity-80"
                      >
                        {sub.name}
                      </div>
                    ) : (
                      <a
                        key={sub.name}
                        href={sub.target}
                        onClick={(e) => scrollToSection(e, sub.target)}
                        className="block py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-md px-3 transition-colors"
                      >
                        {sub.name}
                      </a>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
          {onReplayIntro && (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="w-full text-left py-3 px-3 text-sm font-medium text-accent hover:text-white hover:bg-white/5 rounded-md transition-colors"
            >
              Replay Intro Animation
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
