import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className={`fixed bottom-8 right-8 z-50 p-3 rounded-full bg-accent/20 border border-accent/50 text-accent backdrop-blur-md shadow-[0_4px_15px_rgba(0,180,216,0.3)] hover:bg-accent hover:text-primary hover:shadow-[0_4px_25px_rgba(0,180,216,0.5)] transition-all duration-300 cursor-pointer ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <ArrowUp size={24} />
    </button>
  );
}

export function CookieBanner({ delayShow = false }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (delayShow) return;
    if (!localStorage.getItem('cookie-consent')) {
      setOpen(true);
    }
  }, [delayShow]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed bottom-0 left-0 w-full z-[90] p-4 md:p-6"
        >
          <div className="max-w-7xl mx-auto bg-[#1E293B]/90 backdrop-blur-xl border border-white/10 p-4 md:p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-200 text-sm md:text-base text-center md:text-left">
              We use cookies to improve your experience on{' '}
              <span className="text-accent font-bold">CodeSip</span>. By continuing to browse, you
              agree to our use of cookies.
            </div>
            <button
              type="button"
              onClick={() => {
                localStorage.setItem('cookie-consent', 'true');
                setOpen(false);
              }}
              className="px-8 py-2 bg-accent hover:bg-[#0096B4] text-primary font-bold rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,180,216,0.3)] cursor-pointer"
            >
              Accept
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
