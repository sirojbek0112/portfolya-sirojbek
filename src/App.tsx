import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import { Dashboard } from './components/Dashboard';
import { IntroCurtain } from './components/IntroCurtain';
import { PublicPortfolio, type PublicPage } from './components/PublicPortfolio';
import { TRANSLATIONS } from './i18n';
import type { Language, Profile, Project, ResumeConfig, ThemeMode } from './types';

const FALLBACK_PROFILE: Profile = {
  brandName: 'Sirojbek',
  fullName: 'Sirojbek',
  roleTitle: 'Full-Stack Dasturchi va Bot Muhandisi',
  headline: 'Zamonaviy veb-saytlar va aqlli Telegram botlar yarataman.',
  bio: 'Biznesingizni avtomatlashtiradigan tezkor Telegram botlar, qulay admin panellar va zamonaviy veb-ilovalar ishlab chiqaman.',
  aboutText:
    'Men foydalanuvchilar uchun qulay, tezkor va barqaror raqamli mahsulotlar yaratishga ixtisoslashganman.',
  photoUrl: '',
  location: 'Toshkent, O‘zbekiston',
  experienceYears: '3+',
  telegram: 'https://t.me/',
  instagram: 'https://instagram.com/',
  github: '',
  skills: ['React & TypeScript', 'Node.js', 'Telegram Bot API', 'Tailwind CSS'],
  services: [],
};

const FALLBACK_RESUME: ResumeConfig = {
  summary: '',
  phone: '',
  email: '',
  languagesSpoken: 'O‘zbekcha · Ruscha · Inglizcha',
  experiences: [],
  education: [],
  selectedProjectIds: [],
  showSkills: true,
  showServices: true,
};

type RouteTarget = PublicPage | 'dashboard';

function parseRoute(): RouteTarget {
  const path = window.location.pathname;
  if (path === '/dashboard' || window.location.hash === '#dashboard') return 'dashboard';
  if (path === '/loyihalar') return 'projects';
  if (path === '/yonalishlar') return 'services';
  if (path === '/boglanish') return 'contact';
  return 'home';
}

function routeToPath(target: RouteTarget): string {
  if (target === 'dashboard') return '/dashboard';
  if (target === 'projects') return '/loyihalar';
  if (target === 'services') return '/yonalishlar';
  if (target === 'contact') return '/boglanish';
  return '/';
}

function getInitialTheme(): ThemeMode {
  const saved = localStorage.getItem('portfolio_theme');
  return saved === 'light' ? 'light' : 'dark';
}

function getInitialLang(): Language {
  const saved = localStorage.getItem('portfolio_lang');
  if (saved === 'ru' || saved === 'en' || saved === 'uz') return saved;
  return 'uz';
}

export default function App() {
  const [route, setRoute] = useState<RouteTarget>(parseRoute);
  const [profile, setProfile] = useState<Profile>(FALLBACK_PROFILE);
  const [projects, setProjects] = useState<Project[]>([]);
  const [resume, setResume] = useState<ResumeConfig>(FALLBACK_RESUME);
  const [loading, setLoading] = useState(true);
  const [introEnabled, setIntroEnabled] = useState(true);

  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [lang, setLang] = useState<Language>(getInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  const loadPublicPortfolio = useCallback(async () => {
    try {
      const data = await api.getPublicPortfolio();
      setProfile(data.profile);
      setProjects(data.projects);
      if (data.resume) setResume(data.resume);
      setIntroEnabled(data.settings?.showIntroAnimation ?? true);

      if (!localStorage.getItem('portfolio_theme') && data.settings?.defaultTheme) {
        setTheme(data.settings.defaultTheme);
      }
      if (!localStorage.getItem('portfolio_lang') && data.settings?.defaultLang) {
        setLang(data.settings.defaultLang);
      }
    } catch {
      // Keep fallback state if server is temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPublicPortfolio();
  }, [loadPublicPortfolio]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  function navigateTo(target: RouteTarget) {
    setRoute(target);
    const nextPath = routeToPath(target);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  return (
    <>
      <IntroCurtain
        brandName={profile.brandName}
        subtitle={TRANSLATIONS[lang].intro.subtitle}
        enabled={introEnabled && route !== 'dashboard'}
      />

      {route === 'dashboard' ? (
        <Dashboard
          onBackToSite={() => {
            loadPublicPortfolio();
            navigateTo('home');
          }}
          onPortfolioChanged={loadPublicPortfolio}
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          onApplyTheme={setTheme}
        />
      ) : (
        <PublicPortfolio
          page={route}
          onNavigatePage={navigateTo}
          onOpenDashboard={() => navigateTo('dashboard')}
          profile={profile}
          projects={projects}
          resume={resume}
          loading={loading}
          lang={lang}
          onChangeLang={setLang}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        />
      )}
    </>
  );
}
