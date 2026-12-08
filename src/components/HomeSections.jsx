import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Award,
  Compass,
  Lightbulb,
  Shield,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  DottedWaveBackground,
  FloatingDotsBackground,
  RadialParticlesBackground,
} from './Backgrounds';
import { Tilt3D } from './Tilt3D';
import { Button, GlassCard } from './ui';

function LinkedInIconLarge() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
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

function InstagramIconLarge() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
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

export function HeroSection({ ready = true }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.5 },
    },
  };

  const charVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100 },
    },
  };

  const scrollTo = (target) => {
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent/20 via-primary to-primary">
        <FloatingDotsBackground />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={ready ? 'visible' : 'hidden'}
        className="relative z-10 text-center max-w-4xl mx-auto"
      >
        <motion.p
          variants={itemVariants}
          className="text-secondary font-mono mb-4 text-sm md:text-base tracking-wider"
        >
          गाँव से ग्लोबल तक
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-400">
            Bridging the Gap from
          </span>
          <br />
          <motion.span
            variants={wordVariants}
            initial="hidden"
            animate={ready ? 'visible' : 'hidden'}
            className="animate-text-shimmer"
          >
            {'Local to Global'.split('').map((char, idx) => (
              <motion.span key={idx} variants={charVariants} className="inline-block">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </motion.span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Empowering students with premium internships, career guidance, and cutting-edge project
          development. Step into the future of tech.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center relative"
        >
          <button
            type="button"
            onClick={() => scrollTo('#services')}
            className="relative group block text-left"
          >
            <div className="absolute -inset-1 bg-secondary rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse" />
            <Button variant="primary" className="relative w-full group overflow-hidden">
              <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full skew-x-12 group-hover:animate-[shine_1s_ease-in-out]" />
              <span className="relative z-10">Explore Internships</span>
            </Button>
          </button>

          <button
            type="button"
            onClick={() => scrollTo('#contact')}
            className="block"
          >
            <Button
              variant="secondary"
              className="w-full shadow-[0_0_20px_rgba(0,180,216,0.15)] hover:shadow-[0_0_30px_rgba(0,180,216,0.4)]"
            >
              Contact Us
            </Button>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export function CollegesMarquee() {
  const colleges = [
    { name: 'Darda College', img: '/assets/darda.jpg' },
    { name: 'Dr. Panjabrao Deshmukh', img: '/assets/drpanjab.jpg' },
    { name: 'HVPM', img: '/assets/hvpm.jpg' },
    { name: 'Meghe Group', img: '/assets/oldmeeghe.png' },
    { name: 'PR Pote College', img: '/assets/prpote.jpg' },
    { name: 'Sipna College', img: '/assets/sipna.jpg' },
  ];

  return (
    <section
      id="colleges"
      className="py-12 border-y border-white/5 bg-[#080d18] relative overflow-hidden flex flex-col items-center"
    >
      <p className="text-gray-400 text-sm font-semibold tracking-widest uppercase mb-8 z-10 text-center">
        Trusted By Top Colleges &amp; Institutions
      </p>
      <div className="absolute top-0 left-0 w-24 md:w-48 h-full bg-gradient-to-r from-[#080d18] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-24 md:w-48 h-full bg-gradient-to-l from-[#080d18] to-transparent z-10 pointer-events-none" />

      <div className="flex w-max animate-[scroll-x_20s_linear_infinite] hover:[animation-play-state:paused] group">
        {[1, 2].map((setNum) => (
          <div key={setNum} className="flex gap-16 md:gap-24 px-8 md:px-12 items-center">
            {colleges.map((college, idx) => (
              <div
                key={idx}
                className="w-40 md:w-56 flex-shrink-0 transition-all duration-300 hover:scale-110 cursor-pointer"
              >
                <img
                  src={college.img}
                  alt={college.name}
                  className="w-full h-[120px] object-contain"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.3))' }}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function AnimatedCounter({ to, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 2.5,
      ease: 'easeOut',
      onUpdate: (latest) => {
        if (ref.current) {
          ref.current.textContent = (to < 10 ? latest.toFixed(1) : Math.floor(latest)) + suffix;
        }
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  );
}

export function StatsSection() {
  const stats = [
    { num: 10, suffix: 'k+', label: 'Students Reached' },
    { num: 500, suffix: '+', label: 'project created' },
    { num: 50, suffix: '+', label: 'College Visited' },
    { num: 1, suffix: '+', label: 'Lines of Code' },
  ];

  return (
    <section className="py-32 px-4 bg-primary relative overflow-hidden">
      <DottedWaveBackground />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-6"
            >
              <h3 className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent to-white mb-3 filter drop-shadow-[0_0_10px_rgba(0,180,216,0.3)]">
                <AnimatedCounter to={stat.num} suffix={stat.suffix} />
              </h3>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScrollProjectCard({
  project,
  index,
  total,
  progress,
  spacing,
  isActive,
  onFocusCard,
  onOpenModal,
}) {
  const step = 1 / (total - 1);
  const offset = useTransform(progress, (p) => index - p / step);

  const x = useTransform(offset, (d) => d * spacing);
  const y = useTransform(offset, (d) => Math.abs(d) * 20 - (Math.abs(d) < 0.45 ? 10 : 0));
  const scale = useTransform(offset, (d) => Math.max(0.74, 1.05 - Math.abs(d) * 0.16));
  const rotateY = useTransform(offset, (d) => Math.max(-38, Math.min(38, d * -22)));
  const opacity = useTransform(offset, (d) => Math.max(0.28, 1 - Math.abs(d) * 0.25));
  const zIndex = useTransform(offset, (d) => Math.round(50 - Math.abs(d) * 10));

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        rotateY,
        opacity,
        zIndex,
        transformStyle: 'preserve-3d',
      }}
      onClick={() => (isActive ? onOpenModal(project) : onFocusCard(index))}
      className="absolute w-[300px] sm:w-[350px] md:w-[380px] cursor-pointer select-none will-change-transform"
    >
      <div
        className={`h-[420px] md:h-[455px] relative rounded-[24px] overflow-hidden border transition-all duration-500 bg-[#111827] ${
          isActive
            ? 'border-accent/70 shadow-[0_25px_65px_rgba(0,180,216,0.38)]'
            : 'border-white/10 shadow-2xl hover:border-white/25'
        }`}
      >
        <div
          className={`absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 ${
            isActive ? 'scale-110' : 'scale-100'
          }`}
          style={{ backgroundImage: `url(${project.image})` }}
        />
        <div
          className={`absolute inset-0 z-0 transition-all duration-500 ${
            isActive
              ? 'bg-gradient-to-b from-primary/15 via-primary/45 to-primary/95'
              : 'bg-gradient-to-b from-primary/25 via-primary/65 to-primary/95'
          }`}
        />
        <div
          className={`absolute inset-0 z-0 bg-gradient-to-tr from-accent/40 via-secondary/10 to-transparent transition-opacity duration-500 ${
            isActive ? 'opacity-60' : 'opacity-0'
          }`}
        />

        {/* Top index & tag */}
        <div className="relative z-10 flex items-center justify-between px-7 pt-6">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border backdrop-blur-md transition-colors duration-300 ${
              isActive
                ? 'bg-accent/20 border-accent/50 text-accent'
                : 'bg-white/5 border-white/10 text-gray-400'
            }`}
          >
            {project.tag}
          </span>
          <span className="text-xs font-mono text-gray-400">
            0{index + 1} / 0{total}
          </span>
        </div>

        <div className="relative z-10 flex flex-col justify-end h-[calc(100%-3.5rem)] p-7 md:p-8">
          <h3
            className={`text-2xl md:text-3xl font-bold mb-2.5 transition-colors duration-300 ${
              isActive ? 'text-white drop-shadow-[0_0_12px_rgba(0,180,216,0.45)]' : 'text-white/90'
            }`}
          >
            {project.title}
          </h3>
          <div className="space-y-4">
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">{project.desc}</p>
            <div
              className={`transition-all duration-500 overflow-hidden ${
                isActive ? 'max-h-56 opacity-100 mt-3' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-gray-300 text-sm mb-5 border-l-2 border-secondary/70 pl-4 italic">
                {project.fullDesc}
              </p>
              <Button
                variant="secondary"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenModal(project);
                }}
                className="w-full py-3 bg-white/5 hover:bg-accent hover:text-primary border-accent/50 hover:border-accent transition-all duration-300 text-sm font-bold uppercase tracking-widest relative overflow-hidden group/btn"
              >
                <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full skew-x-12 group-hover/btn:animate-[shine_1s_ease-in-out]" />
                <span className="relative z-10">View Details</span>
              </Button>
            </div>
          </div>
        </div>

        <div
          className={`absolute -bottom-10 -right-10 w-36 h-36 bg-accent/25 rounded-full blur-3xl transition-opacity duration-700 pointer-events-none ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    </motion.div>
  );
}

export function EliteProjectsSection() {
  const sectionRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [spacing, setSpacing] = useState(380);

  const projects = [
    {
      title: 'AI Call Agent',
      tag: 'Voice AI',
      desc: 'Automate outbound and inbound customer calls.',
      fullDesc:
        'Enterprise-grade conversational AI that handles support, sales outreach, and booking 24/7.',
      image:
        'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'WhatsApp Bot',
      tag: 'Omnichannel',
      desc: 'Intelligent DMs and customized sales flows.',
      fullDesc:
        'Connect with thousands of customers automatically via WhatsApp API with NLP intent recognition.',
      image:
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'SaaS Dashboard',
      tag: 'Analytics',
      desc: 'Actionable data insights at a glance.',
      fullDesc:
        'Real-time analytics processing billions of rows into stunning visual charts and alerts.',
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Voice Auth',
      tag: 'Biometrics',
      desc: 'Advanced biometric security layer.',
      fullDesc:
        'Identify users by their unique voice print to provide seamless passwordless authentication flows.',
      image:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
    },
    {
      title: 'Smart Matching',
      tag: 'Deep Learning',
      desc: 'Connect premium talent with tech roles.',
      fullDesc:
        'AI algorithms that perfectly match candidate profiles to job requirements via deep learning.',
      image:
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop',
    },
  ];

  useEffect(() => {
    const updateSpacing = () => {
      if (window.innerWidth < 640) setSpacing(275);
      else if (window.innerWidth < 1024) setSpacing(340);
      else setSpacing(395);
    };
    updateSpacing();
    window.addEventListener('resize', updateSpacing);
    return () => window.removeEventListener('resize', updateSpacing);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 80px', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const idx = Math.round(latest * (projects.length - 1));
    const clamped = Math.max(0, Math.min(projects.length - 1, idx));
    setActiveIndex((prev) => (prev !== clamped ? clamped : prev));
  });

  const progressBarWidth = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  const scrollToProject = (idx) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const startY = sectionTop - 80;
    const endY = sectionTop + el.offsetHeight - window.innerHeight;
    const targetY = startY + (idx / (projects.length - 1)) * (endY - startY);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-primary h-[290vh] !py-0"
      style={{ overflowX: 'clip', overflowY: 'visible' }}
    >
      <div className="sticky top-20 h-[calc(100vh-5rem)] flex flex-col justify-between py-6 md:py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <FloatingDotsBackground count={24} />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[420px] bg-accent/10 rounded-full blur-[130px] pointer-events-none" />

        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-3 reveal">
              Elite{' '}
              <span className="text-accent drop-shadow-[0_0_15px_rgba(0,180,216,0.4)]">
                Projects
              </span>
            </h2>
            <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto">
              Pioneering the future of technology solutions through intelligent automation and
              agentic architectures.
            </p>
          </motion.div>
        </div>

        {/* 3D Scroll Coverflow Stage */}
        <div
          className="relative flex-1 w-full flex items-center justify-center z-10"
          style={{ perspective: '1400px' }}
        >
          <div className="absolute top-0 left-0 w-16 md:w-52 h-full bg-gradient-to-r from-primary via-primary/70 to-transparent z-[60] pointer-events-none" />
          <div className="absolute top-0 right-0 w-16 md:w-52 h-full bg-gradient-to-l from-primary via-primary/70 to-transparent z-[60] pointer-events-none" />

          {projects.map((project, idx) => (
            <ScrollProjectCard
              key={project.title}
              project={project}
              index={idx}
              total={projects.length}
              progress={smoothProgress}
              spacing={spacing}
              isActive={activeIndex === idx}
              onFocusCard={scrollToProject}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>

        {/* Bottom Scroll Indicator & Quick Selector */}
        <div className="max-w-3xl w-full mx-auto px-4 relative z-20 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {projects.map((project, idx) => (
              <button
                key={project.title}
                type="button"
                onClick={() => scrollToProject(idx)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer border ${
                  activeIndex === idx
                    ? 'bg-accent/20 text-white border-accent shadow-[0_0_15px_rgba(0,180,216,0.35)]'
                    : 'bg-white/5 text-gray-400 border-white/10 hover:text-white hover:border-white/30'
                }`}
              >
                <span className="font-mono text-secondary mr-1.5">0{idx + 1}</span>
                <span className="hidden sm:inline">{project.title}</span>
              </button>
            ))}
          </div>

          <div className="w-56 md:w-72 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-secondary to-accent shadow-[0_0_10px_rgba(0,255,136,0.6)]"
              style={{ width: progressBarWidth }}
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-lg w-full rounded-2xl bg-[#0B1221] border border-accent/30 overflow-hidden shadow-[0_25px_80px_rgba(0,180,216,0.25)]"
            >
              <div className="relative h-52">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-transparent to-black/30" />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-accent hover:text-primary flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedProject.title}</h3>
                <p className="text-secondary text-sm font-medium mb-4">{selectedProject.desc}</p>
                <p className="text-gray-300 leading-relaxed mb-6">{selectedProject.fullDesc}</p>
                <Button
                  variant="primary"
                  onClick={() => setSelectedProject(null)}
                  className="w-full"
                >
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export function WhoWeAreSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  const items = [
    {
      text: (
        <>
          <span className="text-white font-bold">Codesip Technology</span> is a leading{' '}
          <span className="text-secondary font-bold drop-shadow-[0_0_12px_rgba(0,255,136,0.3)] tracking-wide">
            GenAI solutions
          </span>{' '}
          provider, empowering modern businesses with cutting-edge intelligence.
        </>
      ),
      glow: 'from-secondary/10 to-transparent',
    },
    {
      text: (
        <>
          Trusted globally by top{' '}
          <span className="text-accent font-bold drop-shadow-[0_0_12px_rgba(0,180,216,0.3)] tracking-wide">
            banks, fintechs
          </span>
          , and enterprise leaders to automate and scale operations safely.
        </>
      ),
      glow: 'from-accent/10 to-transparent',
    },
    {
      text: (
        <>
          A recognized industry pioneer in{' '}
          <span className="text-secondary font-bold drop-shadow-[0_0_12px_rgba(0,255,136,0.3)] tracking-wide">
            Agentic AI
          </span>{' '}
          architectures and autonomous agent orchestration.
        </>
      ),
      glow: 'from-secondary/10 to-transparent',
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] animate-[pulse_6s_ease-in-out_infinite]" />
        <div className="absolute bottom-[10%] right-[20%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] animate-[pulse_8s_ease-in-out_infinite_reverse]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight reveal">
            Who{' '}
            <span className="text-accent drop-shadow-[0_0_15px_rgba(0,180,216,0.3)]">
              We Are
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Defining the standard for enterprise artificial intelligence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {items.map((item, idx) => (
            <motion.div key={idx} variants={cardVariants} className="h-full">
              <Tilt3D className="h-full rounded-[20px]" intensity={8}>
                <GlassCard className="h-full relative overflow-hidden group cursor-default transition-all duration-500 hover:shadow-[0_0_40px_rgba(0,180,216,0.15)] hover:border-accent/40 bg-white/5 border-white/10 rounded-[20px] p-8 md:p-10 flex items-center justify-center text-center reveal">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${item.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
                  />
                  <p className="text-gray-300 text-lg md:text-xl leading-[1.8] relative z-10 font-medium group-hover:text-white transition-colors duration-500">
                    {item.text}
                  </p>
                </GlassCard>
              </Tilt3D>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function CoreValuesSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const values = [
    {
      letter: 'C',
      title: 'Creativity',
      desc: 'We encourage innovative thinking ',
      icon: <Lightbulb className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'O',
      title: 'Ownership',
      desc: 'We take full responsibility for our work.',
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'D',
      title: 'Discipline',
      desc: 'We follow structured processes',
      icon: <Compass className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'E',
      title: 'Excellence',
      desc: 'We strive for high-quality output',
      icon: <Award className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'S',
      title: 'Synergy',
      desc: 'We believe in teamwork',
      icon: <Users className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'I',
      title: 'Integrity',
      desc: 'We act with honesty',
      icon: <Shield className="w-5 h-5 text-accent" />,
    },
    {
      letter: 'P',
      title: 'Progress',
      desc: 'We continuously learn and evolve with technology ',
      icon: <TrendingUp className="w-5 h-5 text-accent" />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-32 bg-primary relative overflow-hidden">
      <DottedWaveBackground />
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 reveal">
            Our Core{' '}
            <span className="text-accent hover:animate-text-shimmer inline-block">Values</span>
          </h2>
          <p className="text-gray-400 text-lg">The foundation of everything we build.</p>
        </motion.div>

        <div className="hidden lg:block relative px-4">
          <div className="absolute top-[80px] left-[5%] w-[90%] h-[80px] flex justify-between pointer-events-none">
            {values.map((_, idx) => (
              <div key={idx} className="relative w-1 h-full flex flex-col items-center">
                <div
                  className={`w-[2px] h-full ${
                    activeIndex === idx ? 'bg-secondary' : 'bg-white/20'
                  } transition-colors duration-300 relative overflow-hidden`}
                >
                  <motion.div
                    initial={{ y: -20 }}
                    animate={{ y: 100 }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: idx * 0.2,
                    }}
                    className={`w-full h-6 ${
                      activeIndex === idx
                        ? 'bg-white shadow-[0_0_10px_#00FF88]'
                        : 'bg-accent/50 shadow-[0_0_8px_#00B4D8]'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-7 gap-4 xl:gap-6"
          >
            {values.map((val, idx) => (
              <motion.div
                key={`letter-${idx}`}
                variants={itemVariants}
                className="flex justify-center mb-28"
              >
                <h3
                  className={`text-6xl font-black transition-all duration-300 ${
                    activeIndex === idx
                      ? 'text-secondary drop-shadow-[0_0_20px_#00FF88] scale-125'
                      : 'text-white/80'
                  }`}
                >
                  {val.letter}
                </h3>
              </motion.div>
            ))}

            {values.map((val, idx) => (
              <motion.div
                key={`card-${idx}`}
                variants={itemVariants}
                className="mt-[-100px] flex h-full"
              >
                <GlassCard
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className={`w-full min-h-[220px] flex flex-col items-center justify-start text-center px-4 py-6 transition-all duration-300 cursor-default ${
                    activeIndex === idx
                      ? '-translate-y-4 scale-110 border-secondary shadow-[0_0_30px_rgba(0,255,136,0.3)] bg-white/10 z-10'
                      : 'border-white/10 opacity-75 z-0'
                  } overflow-hidden group/valuecard`}
                >
                  <div
                    className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center mb-5 transition-all duration-300 shadow-[inset_0_0_15px_rgba(0,180,216,0.15)] group-hover/valuecard:scale-105 group-hover/valuecard:shadow-[inset_0_0_20px_rgba(0,180,216,0.4),0_0_15px_rgba(0,180,216,0.3)] ${
                      activeIndex === idx
                        ? 'bg-accent/10 border border-accent/50 shadow-[inset_0_0_20px_rgba(0,180,216,0.4),0_0_15px_rgba(0,180,216,0.3)] scale-105'
                        : 'bg-primary/30 border border-white/10 opacity-80'
                    }`}
                  >
                    <div className="animate-[pulse_3s_ease-in-out_infinite]">{val.icon}</div>
                  </div>
                  <h4
                    className={`text-base xl:text-lg font-bold mb-3 transition-colors ${
                      activeIndex === idx ? 'text-white' : 'text-gray-300'
                    }`}
                  >
                    {val.title}
                  </h4>
                  <p
                    className={`text-xs xl:text-sm leading-[1.5] transition-colors break-words w-full overflow-hidden ${
                      activeIndex === idx ? 'text-gray-200' : 'text-gray-400'
                    }`}
                  >
                    {val.desc}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="block lg:hidden">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {values.map((val, idx) => (
              <motion.div
                key={`mobile-${idx}`}
                variants={itemVariants}
                className="flex flex-col items-center group"
              >
                <h3 className="text-6xl font-black text-white/90 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] mb-2 group-hover:text-secondary group-hover:scale-110 group-hover:drop-shadow-[0_0_20px_#00FF88] transition-all duration-300">
                  {val.letter}
                </h3>
                <div className="w-[2px] h-12 bg-white/20 relative overflow-hidden mb-2 group-hover:bg-secondary transition-colors duration-300">
                  <motion.div
                    initial={{ y: -20 }}
                    animate={{ y: 60 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="w-full h-4 bg-accent/50 group-hover:bg-white shadow-[0_0_10px_#00B4D8] group-hover:shadow-[0_0_10px_#00FF88]"
                  />
                </div>
                <GlassCard className="w-full max-w-sm min-h-[220px] flex flex-col items-center justify-start text-center px-6 py-6 border-white/10 group-hover:border-secondary transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(0,255,136,0.3)] bg-white/5 overflow-hidden reveal">
                  <div className="shrink-0 w-14 h-14 rounded-full bg-primary/30 border border-white/10 flex items-center justify-center mb-5 transition-all duration-300 shadow-[inset_0_0_15px_rgba(0,180,216,0.15)] opacity-80 group-hover:scale-105 group-hover:opacity-100 group-hover:bg-accent/10 group-hover:border-accent/50 group-hover:shadow-[inset_0_0_20px_rgba(0,180,216,0.4),0_0_15px_rgba(0,180,216,0.3)]">
                    <div className="animate-[pulse_3s_ease-in-out_infinite]">{val.icon}</div>
                  </div>
                  <h4 className="text-xl font-bold mb-3 text-white">{val.title}</h4>
                  <p className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors leading-[1.6] break-words w-full overflow-hidden">
                    {val.desc}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function CoreTeamSection() {
  const members = [
    {
      name: 'Pruthwiraj Landge',
      role: 'Founder & CEO',
      image: '/assets/founder.jpg',
      socials: {
        linkedin: 'https://www.linkedin.com/in/pruthwi-landge-b11a3a202/',
        instagram: 'https://www.instagram.com/pruthvirajlandge.official.07?igsh=dGJ6djU4bjZoazF6',
      },
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section
      id="team"
      className="py-32 bg-primary relative overflow-hidden font-spaceGrotesk"
    >
      <DottedWaveBackground />
      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight reveal">
            The Core{' '}
            <span className="text-accent drop-shadow-[0_0_15px_rgba(0,180,216,0.3)] inline-block">
              Team
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            The visionaries architecting our intelligent systems.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex justify-center"
        >
          {members.map((member, idx) => (
            <motion.div key={idx} variants={itemVariants} className="h-full">
              <Tilt3D className="h-full rounded-[2rem]" intensity={12}>
                <div
                  className="h-full animate-[float_6s_ease-in-out_infinite]"
                  style={{ animationDelay: `${idx * 1.5}s` }}
                >
                  <div className="group h-full relative overflow-hidden transition-all duration-500 p-6 md:p-8 flex flex-col items-center text-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-[2rem] overflow-hidden mb-6 border-2 border-white/10 group-hover:border-accent/50 transition-colors duration-500 shadow-inner">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-primary/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-4 rounded-[2rem]">
                      <a
                        href={member.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-all border border-white/20 hover:border-transparent hover:scale-110"
                      >
                        <LinkedInIconLarge />
                      </a>
                      <a
                        href={member.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} Instagram`}
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#E4405F] hover:text-white transition-all border border-white/20 hover:border-transparent hover:scale-110"
                      >
                        <InstagramIconLarge />
                      </a>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300 drop-shadow-md z-10">
                    {member.name}
                  </h3>
                  <p className="text-secondary font-medium tracking-wide text-sm z-10">
                    {member.role}
                  </p>
                </div>
              </div>
              </Tilt3D>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function EventCard({ title, images, className, variants }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <motion.div variants={variants} className={className}>
      <AnimatePresence mode="wait">
        <motion.img
          key={idx}
          src={images[idx]}
          alt={title}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1.05 }}
          exit={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent opacity-80 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute bottom-6 left-6 right-6 z-10 pointer-events-none transition-transform duration-500 group-hover:-translate-y-2">
        <h3 className="text-white text-xl md:text-2xl font-bold drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)] tracking-wide group-hover:text-secondary transition-colors duration-300">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}

export function EventsSection() {
  const groups = [
    {
      title: 'Team bonding & collaboration',
      images: [
        '/assets/event1.jpg',
        '/assets/event4.jpg',
        '/assets/event5.jpg',
        '/assets/event10.jpg',
      ],
    },
    {
      title: 'Innovation and learning culture',
      images: [
        '/assets/event1.jpg',
        '/assets/event5.jpg',
        '/assets/event8.jpg',
        '/assets/event11.jpg',
      ],
    },
    {
      title: 'Celebrating milestones together',
      images: ['/assets/event3.jpg', '/assets/event6.jpg', '/assets/event1.jpg'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <section
      id="events"
      className="py-32 bg-primary relative overflow-hidden font-spaceGrotesk"
    >
      <DottedWaveBackground />
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white tracking-tight reveal">
            Our{' '}
            <span className="text-secondary drop-shadow-[0_0_15px_rgba(0,255,136,0.3)] inline-block">
              Events
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Moments that define our culture and journey.</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 lg:h-[600px] xl:h-[700px]"
        >
          <div className="flex flex-col gap-6 lg:gap-8 h-full">
            <EventCard
              title={groups[0].title}
              images={groups[0].images}
              variants={itemVariants}
              className="relative group overflow-hidden rounded-[20px] shadow-[0_0_20px_rgba(0,0,0,0.5)] flex-1 border border-white/10 hover:border-secondary hover:shadow-[0_0_30px_rgba(0,255,136,0.2)] transition-colors duration-500 cursor-pointer min-h-[250px] lg:min-h-0"
            />
            <EventCard
              title={groups[1].title}
              images={groups[1].images}
              variants={itemVariants}
              className="relative group overflow-hidden rounded-[20px] shadow-[0_0_20px_rgba(0,0,0,0.5)] flex-1 border border-white/10 hover:border-secondary hover:shadow-[0_0_30px_rgba(0,255,136,0.2)] transition-colors duration-500 cursor-pointer min-h-[250px] lg:min-h-0"
            />
          </div>
          <EventCard
            title={groups[2].title}
            images={groups[2].images}
            variants={itemVariants}
            className="relative group overflow-hidden rounded-[20px] shadow-[0_0_30px_rgba(0,0,0,0.6)] h-[400px] lg:h-full border border-white/10 hover:border-secondary hover:shadow-[0_0_30px_rgba(0,255,136,0.2)] transition-colors duration-500 cursor-pointer"
          />
        </motion.div>
      </div>
    </section>
  );
}

export function PremiumServicesSection() {
  const services = [
    {
      title: 'Internship Programs',
      desc: 'Gain real-world experience with top startups and MNCs globally.',
    },
    {
      title: 'Career Guidance',
      desc: '1-on-1 mentorship with industry experts to land your dream tech job.',
    },
    {
      title: 'Project Development',
      desc: 'End-to-end development of custom software solutions for startups.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-primary relative overflow-hidden">
      <RadialParticlesBackground />
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 reveal">
            Our Premium <span className="text-secondary">Services</span>
          </h2>
          <p className="text-gray-400">Turbocharge your career trajectory.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <a key={idx} href="#contact" className="block group">
              <Tilt3D className="rounded-xl h-full" intensity={9}>
                <GlassCard className="h-full reveal transition-all duration-300 group-hover:border-secondary/50 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.2)]">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {service.desc}
                  </p>
                </GlassCard>
              </Tilt3D>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
