import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

export function IntroOverlay({ isVisible, onComplete }) {
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    setProgress(0);
    setIsReady(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // If autoplay fails even when muted, fall back to a short timer so the site never stays blocked
          setTimeout(onComplete, 1200);
        });
      }
    }

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible, onComplete]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-video-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-[#04070f] flex items-center justify-center overflow-hidden"
        >
          {/* Ambient matching emerald/cyan backdrop */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,136,0.09)_0%,rgba(0,180,216,0.05)_40%,#04070f_80%)] pointer-events-none" />

          {/* Crisp Full-HD video container without over-stretching or cropping text */}
          <div className="relative z-10 w-full h-full flex items-center justify-center">
            <video
              ref={videoRef}
              src="/intro-animation.mp4"
              autoPlay
              muted={isMuted}
              playsInline
              preload="auto"
              onLoadedData={() => setIsReady(true)}
              onCanPlay={() => setIsReady(true)}
              onTimeUpdate={handleTimeUpdate}
              onEnded={onComplete}
              onError={onComplete}
              className={`w-full h-full object-contain transition-opacity duration-300 [filter:contrast(1.03)_saturate(1.05)] ${
                isReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          {/* Subtle top/bottom vignette */}
          <div className="absolute inset-0 pointer-events-none z-20 bg-gradient-to-t from-[#04070f]/65 via-transparent to-[#04070f]/30" />

          {/* Floating controls */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="fixed bottom-7 right-6 md:bottom-9 md:right-9 z-30 flex items-center gap-3"
          >
            <button
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
              className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0A0F1C]/75 hover:bg-[#0A0F1C] border border-white/15 hover:border-accent/60 text-gray-200 hover:text-white backdrop-blur-md text-xs font-medium tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-4 h-4 text-accent" />
                  <span className="hidden sm:inline">Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-secondary" />
                  <span className="hidden sm:inline">Sound On</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onComplete}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#0A0F1C]/75 hover:bg-secondary hover:text-primary border border-white/15 hover:border-secondary text-white backdrop-blur-md text-xs font-semibold tracking-wider uppercase transition-all duration-300 shadow-[0_0_20px_rgba(0,180,216,0.2)] hover:shadow-[0_0_25px_rgba(0,255,136,0.45)] cursor-pointer"
            >
              <span>Skip Intro</span>
              <SkipForward className="w-3.5 h-3.5" />
            </button>
          </motion.div>

          {/* Bottom progress bar */}
          <div className="fixed bottom-0 left-0 right-0 h-[3px] bg-white/10 z-30">
            <div
              className="h-full bg-gradient-to-r from-secondary to-accent shadow-[0_0_12px_rgba(0,255,136,0.7)] transition-[width] duration-150 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
