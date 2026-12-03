import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  FileText,
  Instagram,
  Menu,
  Moon,
  Search,
  Send,
  Sun,
  User,
  X,
} from 'lucide-react';
import { api } from '../api';
import { localizeProfile, localizeProject, TRANSLATIONS } from '../i18n';
import type {
  ContactPlatform,
  Language,
  Profile,
  Project,
  ResumeConfig,
  ThemeMode,
} from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ResumeModal } from './ResumeModal';

export type PublicPage = 'home' | 'projects' | 'services' | 'contact';

interface PublicPortfolioProps {
  page: PublicPage;
  onNavigatePage: (page: PublicPage) => void;
  onOpenDashboard: () => void;
  profile: Profile;
  projects: Project[];
  resume: ResumeConfig;
  loading: boolean;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

type FilterOption = 'all' | 'website' | 'bot';

function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 550;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return <>{display}</>;
}

export function PublicPortfolio({
  page,
  onNavigatePage,
  onOpenDashboard,
  profile,
  projects,
  resume,
  loading,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
}: PublicPortfolioProps) {
  const t = TRANSLATIONS[lang];
  const locProfile = useMemo(() => localizeProfile(profile, lang), [profile, lang]);
  const locProjects = useMemo(
    () => projects.map((p) => localizeProject(p, lang)),
    [projects, lang]
  );

  const [filter, setFilter] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [platform, setPlatform] = useState<ContactPlatform>('telegram');
  const [contactHandle, setContactHandle] = useState('');
  const [messageText, setMessageText] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [msgSuccess, setMsgSuccess] = useState(false);
  const [lastSubmitted, setLastSubmitted] = useState<{
    platform: ContactPlatform;
    text: string;
  } | null>(null);
  const [msgError, setMsgError] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  const websiteCount = useMemo(
    () => locProjects.filter((p) => p.type === 'website').length,
    [locProjects]
  );
  const botCount = useMemo(
    () => locProjects.filter((p) => p.type === 'bot').length,
    [locProjects]
  );

  const featuredProjects = useMemo(() => {
    const featured = locProjects.filter((p) => p.featured);
    return (featured.length > 0 ? featured : locProjects).slice(0, 2);
  }, [locProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return locProjects.filter((project) => {
      if (filter !== 'all' && project.type !== filter) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(q)) ||
        (project.botUsername ?? '').toLowerCase().includes(q)
      );
    });
  }, [locProjects, filter, searchQuery]);

  async function handleContactSubmit(e: FormEvent) {
    e.preventDefault();
    setMsgError('');
    setMsgSuccess(false);
    setSendingMsg(true);
    try {
      await api.sendMessage({
        senderName: senderName.trim(),
        platform,
        contactHandle: contactHandle.trim(),
        message: messageText.trim(),
      });
      setLastSubmitted({
        platform,
        text: `${senderName.trim()} (${contactHandle.trim()}): ${messageText.trim()}`,
      });
      setMsgSuccess(true);
      setSenderName('');
      setContactHandle('');
      setMessageText('');
    } catch (err) {
      setMsgError(err instanceof Error ? err.message : 'Error');
    } finally {
      setSendingMsg(false);
    }
  }

  const navItems: { id: PublicPage; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'projects', label: t.nav.projects },
    { id: 'services', label: t.nav.services },
    { id: 'contact', label: t.nav.contact },
  ];

  const filterTabs: { id: FilterOption; label: string; count: number }[] = [
    { id: 'all', label: t.projects.filterAll, count: locProjects.length },
    { id: 'website', label: t.projects.filterWebsites, count: websiteCount },
    { id: 'bot', label: t.projects.filterBots, count: botCount },
  ];

  const telegramDirectHref = locProfile.telegram
    ? `${locProfile.telegram}${
        lastSubmitted
          ? `${locProfile.telegram.includes('?') ? '&' : '?'}text=${encodeURIComponent(lastSubmitted.text)}`
          : ''
      }`
    : 'https://t.me/';

  const instagramDirectHref = locProfile.instagram || 'https://instagram.com/';

  return (
    <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#09090B] text-[#111113] dark:text-[#F4F4F5] flex flex-col relative overflow-x-clip transition-colors duration-300">
      {/* Subtle Architectural Dot-Grid + Spotlight Backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-dot-grid opacity-75" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[480px] bg-gradient-to-b from-[#2563EB]/[0.08] dark:from-[#3B82F6]/[0.14] via-[#2563EB]/[0.02] to-transparent"
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F8F6]/85 dark:bg-[#09090B]/85 backdrop-blur-xl border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onNavigatePage('home')}
            className="font-display text-lg font-bold tracking-tight text-[#111113] dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {locProfile.brandName || 'Sirojbek'}
          </motion.button>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigatePage(item.id)}
                  className={`relative py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#111113] dark:text-white'
                      : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="top-nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#2563EB] dark:bg-[#3B82F6] rounded-full"
                    />
                  )}
                </motion.button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* UZ / RU / EN Selector */}
            <div
              role="group"
              aria-label="Language"
              className="flex items-center p-0.5 rounded-lg bg-[#EFEFE9] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A]"
            >
              {(['uz', 'ru', 'en'] as const).map((code) => {
                const active = lang === code;
                return (
                  <motion.button
                    key={code}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => onChangeLang(code)}
                    className={`relative px-2 py-1 text-[11px] font-semibold uppercase rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[#111113] dark:text-white'
                        : 'text-[#71717A] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 bg-white dark:bg-[#27272A] rounded-md shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Theme Toggle */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.08, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-[#111113] dark:text-[#F4F4F5] flex items-center justify-center hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FBBF24]" />
              ) : (
                <Moon className="w-4 h-4 text-[#2563EB]" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={onOpenDashboard}
              className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#111113] dark:bg-[#2563EB] rounded-lg hover:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              {t.nav.dashboard}
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Menu"
              className="md:hidden w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] flex items-center justify-center text-[#111113] dark:text-white cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] bg-[#2563EB] dark:bg-[#3B82F6] origin-left"
        />

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F8F6] dark:bg-[#09090B] px-4 py-3 flex flex-wrap gap-2.5 text-sm font-medium">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigatePage(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap cursor-pointer ${
                  page === item.id
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#3F3F46] dark:text-[#D4D4D8]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Dedicated Pages (instant mount, zero blocking exit states) */}
      <main className="flex-1 relative z-10">
        {/* PAGE 1: HOME */}
        {page === 'home' && (
          <motion.div
            key={`page-home-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-center">
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: 0.04 }}
                    className="flex flex-wrap items-center gap-2 text-sm text-[#52525B] dark:text-[#A1A1AA]"
                  >
                    <span>{locProfile.roleTitle}</span>
                    {locProfile.location && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{locProfile.location}</span>
                      </>
                    )}
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                    className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] text-[#111113] dark:text-white mt-4 text-balance"
                  >
                    {locProfile.headline}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                    className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mt-6 max-w-xl"
                  >
                    {locProfile.bio}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 flex flex-wrap items-center gap-3.5"
                  >
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onNavigatePage('projects')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm shadow-[#2563EB]/25"
                    >
                      <span>{t.hero.viewProjects}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setResumeOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#111114] text-[#111113] dark:text-white text-sm font-medium hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6]" />
                      <span>{t.hero.downloadResume}</span>
                    </motion.button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onNavigatePage('contact')}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#111114] text-[#111113] dark:text-white text-sm font-medium hover:border-[#111113] dark:hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.hero.contactMe}</span>
                    </motion.button>
                  </motion.div>
                </div>

                {/* Portrait Container */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.97, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -3 }}
                  className="lg:col-span-5"
                >
                  <div className="h-full min-h-[340px] lg:min-h-[420px] rounded-2xl border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-hidden relative flex flex-col shadow-sm">
                    {locProfile.photoUrl ? (
                      <>
                        <img
                          src={locProfile.photoUrl}
                          alt={locProfile.fullName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover flex-1"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-6 text-white">
                          <p className="font-display text-xl font-semibold tracking-tight">
                            {locProfile.fullName}
                          </p>
                          <p className="text-xs text-white/80 mt-0.5">{locProfile.roleTitle}</p>
                        </div>
                      </>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#F2F2EE] dark:bg-[#141418]">
                        <motion.div
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                          className="w-24 h-24 rounded-2xl border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#1C1C22] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] mb-5 shadow-xs"
                        >
                          <User className="w-10 h-10 stroke-[1.5]" />
                        </motion.div>
                        <p className="font-display text-lg font-semibold text-[#111113] dark:text-white">
                          {locProfile.fullName}
                        </p>
                        <p className="text-sm text-[#71717A] dark:text-[#A1A1AA] mt-1 max-w-[260px]">
                          {t.hero.noPhotoHint}
                        </p>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.04, y: -1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={onOpenDashboard}
                          className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-xs font-medium text-[#111113] dark:text-white hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Camera className="w-3.5 h-3.5" />
                          <span>{t.hero.addPhotoBtn}</span>
                        </motion.button>
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* 4-Column Animated Metrics Row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] rounded-2xl divide-y lg:divide-y-0 lg:divide-x divide-[#E4E4E7] dark:divide-[#27272A]"
              >
                <div className="p-5 sm:p-6">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {t.hero.totalProjects}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] dark:text-white mt-1 tabular-nums">
                    <AnimatedCounter value={locProjects.length} />
                  </p>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">{t.hero.websites}</p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] dark:text-white mt-1 tabular-nums">
                    <AnimatedCounter value={websiteCount} />
                  </p>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">{t.hero.bots}</p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] dark:text-white mt-1 tabular-nums">
                    <AnimatedCounter value={botCount} />
                  </p>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                    {t.hero.experience}
                  </p>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#111113] dark:text-white mt-1 tabular-nums">
                    {locProfile.experienceYears || '3+'} {t.hero.yearsUnit}
                  </p>
                </div>
              </motion.div>
            </section>

            {/* Marquee Ribbon */}
            <div className="border-y border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] overflow-hidden py-3.5 select-none">
              <motion.div
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="flex items-center gap-8 whitespace-nowrap w-max text-sm text-[#52525B] dark:text-[#A1A1AA] font-medium"
              >
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-8">
                    {t.marquee.map((word, idx) => (
                      <span key={idx} className="inline-flex items-center gap-8">
                        <span>{word}</span>
                        <span aria-hidden="true" className="text-[#D4D4D8] dark:text-[#3F3F46]">
                          ·
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Featured Preview Strip on Home Page */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111113] dark:text-white">
                  {t.hero.featuredHeading}
                </h2>
                <motion.button
                  type="button"
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onNavigatePage('projects')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#2563EB] dark:text-[#3B82F6] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.allProjectsBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>

              {featuredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {featuredProjects.map((project, idx) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={idx}
                      t={t.projects}
                      onOpenDetails={setSelectedProject}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-10 text-center">
                  <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                    {t.projects.emptyNoDataDesc}
                  </p>
                </div>
              )}
            </section>
          </motion.div>
        )}

        {/* PAGE 2: PROJECTS */}
        {page === 'projects' && (
          <motion.section
            key={`page-projects-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-white text-balance">
                  {t.projects.pageTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] mt-2 max-w-xl">
                  {t.projects.pageSubtitle}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.projects.searchPlaceholder}
                    aria-label={t.projects.searchPlaceholder}
                    className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div
                  role="tablist"
                  className="flex items-center gap-1 p-1 bg-[#EFEFE9] dark:bg-[#18181B] rounded-lg"
                >
                  {filterTabs.map((tab) => {
                    const active = filter === tab.id;
                    return (
                      <motion.button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilter(tab.id)}
                        className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-[#111113] dark:text-white'
                            : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="projects-page-filter"
                            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                            className="absolute inset-0 bg-white dark:bg-[#27272A] rounded-md shadow-xs"
                          />
                        )}
                        <span className="relative z-10 tabular-nums">
                          {tab.label} ({tab.count})
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                {[0, 1, 2, 3].map((idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl overflow-hidden animate-pulse"
                  >
                    <div className="aspect-[4/3] bg-[#EAEAE4] dark:bg-[#18181B]" />
                    <div className="p-6 space-y-3">
                      <div className="h-3 w-32 bg-[#EAEAE4] dark:bg-[#27272A] rounded" />
                      <div className="h-6 w-2/3 bg-[#EAEAE4] dark:bg-[#27272A] rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="mt-10 bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-12 text-center">
                <p className="font-display text-lg font-semibold text-[#111113] dark:text-white">
                  {t.projects.emptyTitle}
                </p>
                <p className="text-sm text-[#71717A] dark:text-[#A1A1AA] mt-2">
                  {locProjects.length === 0
                    ? t.projects.emptyNoDataDesc
                    : t.projects.emptySearchDesc}
                </p>
                <div className="mt-5 flex justify-center gap-3">
                  {locProjects.length === 0 ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={onOpenDashboard}
                      className="px-4 py-2 text-sm font-medium rounded-lg bg-[#2563EB] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      {t.projects.goDashboard}
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => {
                        setFilter('all');
                        setSearchQuery('');
                      }}
                      className="px-4 py-2 text-sm font-medium rounded-lg border border-[#D4D4D8] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[#111113] dark:text-white hover:border-[#111113] transition-colors cursor-pointer"
                    >
                      {t.projects.clearFilter}
                    </motion.button>
                  )}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    t={t.projects}
                    onOpenDetails={setSelectedProject}
                  />
                ))}
              </div>
            )}
          </motion.section>
        )}

        {/* PAGE 3: SERVICES / CAPABILITIES */}
        {page === 'services' && (
          <motion.section
            key={`page-services-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <div>
                <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-white text-balance">
                  {t.services.pageTitle}
                </h1>
                <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] mt-2 max-w-2xl">
                  {t.services.pageSubtitle}
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.services.downloadResume}</span>
              </motion.button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-10">
              <div className="lg:col-span-5">
                <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 sm:p-8">
                  <h2 className="font-display text-xl font-bold text-[#111113] dark:text-white">
                    {t.services.aboutHeading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mt-4 whitespace-pre-line">
                    {locProfile.aboutText}
                  </p>

                  {locProfile.skills.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
                      <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-2.5">
                        {t.services.skillsHeading}
                      </p>
                      <p className="text-sm font-mono text-[#111113] dark:text-[#E4E4E7] leading-relaxed">
                        {locProfile.skills.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#111113] dark:text-white mb-4">
                  {t.services.directionsHeading}
                </h2>
                {locProfile.services.map((srv, idx) => {
                  const title =
                    lang === 'ru'
                      ? srv.titleRu || srv.titleUz
                      : lang === 'en'
                        ? srv.titleEn || srv.titleUz
                        : srv.titleUz;
                  const desc =
                    lang === 'ru'
                      ? srv.descRu || srv.descUz
                      : lang === 'en'
                        ? srv.descEn || srv.descUz
                        : srv.descUz;

                  return (
                    <motion.div
                      key={srv.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      whileHover={{ y: -3 }}
                      className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#2563EB]/60 rounded-2xl p-6 transition-colors"
                    >
                      <h3 className="font-display text-lg font-semibold text-[#111113] dark:text-white">
                        {title}
                      </h3>
                      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed mt-2">
                        {desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.section>
        )}

        {/* PAGE 4: CONTACT (TELEGRAM & INSTAGRAM ONLY) */}
        {page === 'contact' && (
          <motion.section
            key={`page-contact-${lang}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16"
          >
            <div className="pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111113] dark:text-white text-balance">
                {t.contact.pageTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA] mt-2 max-w-2xl">
                {t.contact.pageSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA]">
                  {t.contact.directChannels}
                </p>

                <motion.a
                  href={locProfile.telegram || 'https://t.me/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#3B82F6] flex items-center justify-center shrink-0">
                      <Send className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-[#111113] dark:text-white">
                        {t.contact.telegramCardTitle}
                      </p>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                        {t.contact.telegramCardDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#71717A] shrink-0" />
                </motion.a>

                <motion.a
                  href={locProfile.instagram || 'https://instagram.com/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-between p-5 rounded-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#E11D48] transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#E11D48]/10 text-[#E11D48] flex items-center justify-center shrink-0">
                      <Instagram className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-display text-base font-semibold text-[#111113] dark:text-white">
                        {t.contact.instagramCardTitle}
                      </p>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                        {t.contact.instagramCardDesc}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#71717A] shrink-0" />
                </motion.a>

                <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] pt-2">
                  {t.contact.onlyTgIgNote}
                </p>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 space-y-5"
                >
                  <h2 className="font-display text-xl font-bold text-[#111113] dark:text-white">
                    {t.contact.formTitle}
                  </h2>

                  <div>
                    <label className="block text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] mb-2">
                      {t.contact.platformLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-2 p-1 bg-[#EFEFE9] dark:bg-[#18181B] rounded-lg">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPlatform('telegram')}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                          platform === 'telegram'
                            ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white shadow-xs'
                            : 'text-[#52525B] dark:text-[#A1A1AA]'
                        }`}
                      >
                        <Send className="w-4 h-4 text-[#2563EB]" />
                        <span>Telegram</span>
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setPlatform('instagram')}
                        className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                          platform === 'instagram'
                            ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white shadow-xs'
                            : 'text-[#52525B] dark:text-[#A1A1AA]'
                        }`}
                      >
                        <Instagram className="w-4 h-4 text-[#E11D48]" />
                        <span>Instagram</span>
                      </motion.button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#111113] dark:text-white mb-1.5"
                      >
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder={t.contact.namePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-handle"
                        className="block text-sm font-medium text-[#111113] dark:text-white mb-1.5"
                      >
                        {platform === 'telegram'
                          ? t.contact.handleLabelTelegram
                          : t.contact.handleLabelInstagram}
                      </label>
                      <input
                        id="contact-handle"
                        type="text"
                        required
                        value={contactHandle}
                        onChange={(e) => setContactHandle(e.target.value)}
                        placeholder={
                          platform === 'telegram'
                            ? t.contact.handlePlaceholderTelegram
                            : t.contact.handlePlaceholderInstagram
                        }
                        className="w-full px-3.5 py-2.5 text-sm font-mono bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#111113] dark:text-white mb-1.5"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB] resize-none"
                    />
                  </div>

                  {msgError && (
                    <p className="text-sm text-[#DC2626]" role="alert">
                      {msgError}
                    </p>
                  )}

                  {msgSuccess && (
                    <div
                      className="p-4 rounded-xl bg-[#16A34A]/10 border border-[#16A34A]/25 space-y-3"
                      role="status"
                    >
                      <div className="flex items-start gap-2 text-sm text-[#16A34A] dark:text-[#4ADE80]">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{t.contact.successMsg}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={telegramDirectHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{t.contact.openTelegramDirect}</span>
                        </a>
                        <a
                          href={instagramDirectHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#E11D48] text-white text-xs font-medium hover:bg-[#BE123C] transition-colors"
                        >
                          <Instagram className="w-3.5 h-3.5" />
                          <span>{t.contact.openInstagramDirect}</span>
                        </a>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end">
                    <motion.button
                      type="submit"
                      disabled={sendingMsg}
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      className="px-6 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {sendingMsg ? t.contact.submittingBtn : t.contact.submitBtn}
                    </motion.button>
                  </div>
                </form>
              </div>
            </div>
          </motion.section>
        )}
      </main>

      <footer className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] py-8 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#71717A] dark:text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} {locProfile.fullName}. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigatePage('projects')}
              className="hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.projects}
            </button>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
            >
              {t.footer.resumeLink}
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('contact')}
              className="hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.contact}
            </button>
            <button
              type="button"
              onClick={onOpenDashboard}
              className="hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
            >
              {t.nav.dashboard}
            </button>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        t={t.projects}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        profile={profile}
        projects={projects}
        resume={resume}
        lang={lang}
      />
    </div>
  );
}
