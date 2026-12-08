function LinkedInIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const scrollTo = (e, target) => {
    e.preventDefault();
    if (target === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative bg-gradient-to-b from-[#111827] to-[#0A0F1C] pt-24 pb-8 border-t border-white/5 font-sans overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent shadow-[0_0_20px_rgba(0,180,216,0.5)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          <div className="flex flex-col">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, '#home')}
              className="mb-5 block w-fit"
            >
              <img
                src="/assets/logo.jpg"
                alt="CodeSip"
                loading="lazy"
                className="h-7 md:h-9 w-auto object-contain rounded-md"
              />
            </a>
            <p className="text-[#A0A0A0] text-[15px] leading-relaxed max-w-xs font-medium">
              Building AI-powered solutions for the future. Elevating modern infrastructure through
              intelligent automation.
            </p>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[17px] font-semibold text-white mb-6 tracking-wide">Navigation</h4>
            <ul className="space-y-4">
              {[
                { name: 'Home', target: '#home' },
                { name: 'Services', target: '#services' },
                { name: 'Internships', target: '#services' },
                { name: 'Careers', target: '#team' },
                { name: 'MOUs & Collabs', target: '#colleges' },
                { name: 'Contact', target: '#contact' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.target}
                    onClick={(e) => scrollTo(e, item.target)}
                    className="text-[15px] text-[#A0A0A0] hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] block hover:translate-x-1"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[17px] font-semibold text-white mb-6 tracking-wide">Our Services</h4>
            <ul className="space-y-4">
              {[
                { name: 'Final Year Projects', target: '#services' },
                { name: 'Manpower Supply (Vendor)', target: '#services' },
                { name: 'Internship Programs', target: '#services' },
                { name: 'Web & App Development', target: '#projects' },
              ].map((item) => (
                <li key={item.name}>
                  <a
                    href={item.target}
                    onClick={(e) => scrollTo(e, item.target)}
                    className="text-[15px] text-[#A0A0A0] hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] block hover:translate-x-1"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[17px] font-semibold text-white mb-6 tracking-wide">Connect</h4>
            <ul className="space-y-4 mb-8">
              <li>
                <a
                  href="mailto:hr@codesip.in"
                  className="text-[15px] text-[#A0A0A0] hover:text-accent transition-colors duration-200 block"
                >
                  hr@codesip.in
                </a>
              </li>
              <li>
                <span className="text-[15px] text-[#A0A0A0] block">
                  Registered HQ: Navi Mumbai, Maharashtra, India
                </span>
              </li>
              <li>
                <span className="text-[15px] text-[#A0A0A0] block mt-1">
                  Working Locations: Amravati &amp; Pune
                </span>
              </li>
            </ul>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/codesip-technology-llp/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeSip LinkedIn"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#A0A0A0] hover:text-secondary hover:border-secondary/40 hover:bg-secondary/10 hover:shadow-[0_0_15px_rgba(0,255,136,0.2)] transition-all duration-300"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://www.instagram.com/codesip?igsh=Y3F2ZnUxN2I4bHM2"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="CodeSip Instagram"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#A0A0A0] hover:text-[#E4405F] hover:border-[#E4405F]/40 hover:bg-[#E4405F]/10 hover:shadow-[0_0_15px_rgba(228,64,95,0.2)] transition-all duration-300"
              >
                <InstagramIcon />
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, '#contact')}
                aria-label="CodeSip Twitter"
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center text-[#A0A0A0] hover:text-accent hover:border-accent/40 hover:bg-accent/10 hover:shadow-[0_0_15px_rgba(0,180,216,0.2)] transition-all duration-300"
              >
                <TwitterIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-white/10 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[14px] text-[#A0A0A0]">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p>© 2025 Codesip Technology. All rights reserved.</p>
            <a href="mailto:hr@codesip.in" className="hover:text-accent transition-colors">
              hr@codesip.in
            </a>
          </div>
          <div className="flex gap-8 font-medium">
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="hover:text-white transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollTo(e, '#contact')}
              className="hover:text-white transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
