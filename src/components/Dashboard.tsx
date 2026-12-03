import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  Camera,
  Check,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Globe,
  Inbox,
  Instagram,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Moon,
  Plus,
  Send,
  Settings,
  Share2,
  Star,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import { api } from '../api';
import { localizeProfile, TRANSLATIONS } from '../i18n';
import type {
  AuthStatus,
  ContactMessage,
  Language,
  Profile,
  Project,
  ProjectType,
  ResumeConfig,
  ServiceItem,
  SiteSettings,
  ThemeMode,
} from '../types';
import { prepareImageForUpload } from '../utils/imageUpload';
import { ImageWithFallback } from './ImageWithFallback';
import { ProjectFormModal } from './ProjectFormModal';

interface DashboardProps {
  onBackToSite: () => void;
  onPortfolioChanged: () => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onApplyTheme: (theme: ThemeMode) => void;
}

type DashboardTab =
  | 'overview'
  | 'websites'
  | 'bots'
  | 'profile'
  | 'socials'
  | 'skills'
  | 'resume'
  | 'messages'
  | 'settings';

export function Dashboard({
  onBackToSite,
  onPortfolioChanged,
  lang,
  onChangeLang,
  theme,
  onToggleTheme,
  onApplyTheme,
}: DashboardProps) {
  const t = TRANSLATIONS[lang].dashboard;

  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [loadingData, setLoadingData] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [resume, setResume] = useState<ResumeConfig | null>(null);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [skillsText, setSkillsText] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [defaultModalType, setDefaultModalType] = useState<ProjectType>('website');

  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState('');
  const [profileError, setProfileError] = useState('');

  const [msgFilter, setMsgFilter] = useState<'all' | 'unread'>('all');

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState('');

  const [savingResume, setSavingResume] = useState(false);
  const [resumeNotice, setResumeNotice] = useState('');
  const [resumeError, setResumeError] = useState('');

  const [newUsername, setNewUsername] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const loadDashboardData = useCallback(async () => {
    setLoadingData(true);
    try {
      const data = await api.getAdminData();
      setProfile(data.profile);
      setSkillsText(data.profile.skills.join(', '));
      setProjects(data.projects);
      setMessages(data.messages);
      setResume(data.resume);
      setSettings(data.settings);
    } catch {
      const status = await api.getAuthStatus().catch(() => null);
      if (status) setAuthStatus(status);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    api
      .getAuthStatus()
      .then((status) => {
        if (!mounted) return;
        setAuthStatus(status);
        if (status.username) setNewUsername(status.username);
        if (status.isAuthenticated) {
          loadDashboardData();
        }
      })
      .finally(() => {
        if (mounted) setAuthLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [loadDashboardData]);

  async function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      const res = await api.login(usernameInput.trim(), passwordInput.trim());
      setAuthStatus({ isAuthenticated: true, username: res.username });
      setNewUsername(res.username);
      setPasswordInput('');
      await loadDashboardData();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login error');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleLogout() {
    await api.logout();
    setAuthStatus({ isAuthenticated: false, username: null });
  }

  async function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !profile) return;
    setProfileError('');
    setProfileNotice('');
    setUploadingPhoto(true);
    try {
      const prepared = await prepareImageForUpload(file);
      const uploaded = await api.uploadImage(prepared, file.name);
      const nextProfile = { ...profile, photoUrl: uploaded.url };
      setProfile(nextProfile);
      await api.updateProfile(nextProfile);
      setProfileNotice(t.profileTab.savedNotice);
      onPortfolioChanged();
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Upload error');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  }

  async function handleRemovePhoto() {
    if (!profile) return;
    setProfileError('');
    setProfileNotice('');
    const nextProfile = { ...profile, photoUrl: '' };
    setProfile(nextProfile);
    try {
      await api.updateProfile(nextProfile);
      setProfileNotice(t.profileTab.savedNotice);
      onPortfolioChanged();
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Error');
    }
  }

  async function saveProfilePayload(customNotice: string) {
    if (!profile) return;
    setSavingProfile(true);
    setProfileNotice('');
    setProfileError('');
    try {
      const payload: Profile = {
        ...profile,
        skills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await api.updateProfile(payload);
      setProfile(res.profile);
      setSkillsText(res.profile.skills.join(', '));
      setProfileNotice(customNotice);
      onPortfolioChanged();
    } catch (err) {
      setProfileError(err instanceof Error ? err.message : 'Error');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handleTogglePublished(project: Project) {
    try {
      const res = await api.updateProject(project.id, { published: !project.published });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? res.project : p)));
      onPortfolioChanged();
    } catch {
      // Ignore
    }
  }

  async function handleToggleFeatured(project: Project) {
    try {
      const res = await api.updateProject(project.id, { featured: !project.featured });
      setProjects((prev) => prev.map((p) => (p.id === project.id ? res.project : p)));
      onPortfolioChanged();
    } catch {
      // Ignore
    }
  }

  async function handleDeleteProject(id: string) {
    try {
      await api.deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      onPortfolioChanged();
    } catch {
      // Ignore
    }
  }

  async function handleClearStarterProjects() {
    try {
      await api.clearStarterProjects();
      setProjects((prev) => prev.filter((p) => !p.isStarter));
      onPortfolioChanged();
    } catch {
      // Ignore
    }
  }

  async function handleToggleMessageRead(msg: ContactMessage) {
    try {
      await api.markMessageRead(msg.id, !msg.read);
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, read: !m.read } : m))
      );
    } catch {
      // Ignore
    }
  }

  async function handleDeleteMessage(id: string) {
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m.id !== id));
    } catch {
      // Ignore
    }
  }

  async function handleSaveSettings(e: FormEvent) {
    e.preventDefault();
    if (!settings) return;
    setSavingSettings(true);
    setSettingsNotice('');
    try {
      const res = await api.updateSettings(settings);
      setSettings(res.settings);
      onChangeLang(res.settings.defaultLang);
      onApplyTheme(res.settings.defaultTheme);
      setSettingsNotice(TRANSLATIONS[res.settings.defaultLang].dashboard.settingsTab.savedSettingsMsg);
      onPortfolioChanged();
    } finally {
      setSavingSettings(false);
    }
  }

  async function handleSaveResume(e: FormEvent) {
    e.preventDefault();
    if (!resume) return;
    setSavingResume(true);
    setResumeNotice('');
    setResumeError('');
    try {
      const res = await api.updateResume(resume);
      setResume(res.resume);
      setResumeNotice(t.resumeTab.savedNotice);
      onPortfolioChanged();
    } catch (err) {
      setResumeError(err instanceof Error ? err.message : 'Error');
    } finally {
      setSavingResume(false);
    }
  }

  function handleAddExperience() {
    if (!resume) return;
    setResume({
      ...resume,
      experiences: [
        ...resume.experiences,
        {
          id: `exp-${Date.now()}`,
          role: '',
          company: '',
          period: '',
          description: '',
        },
      ],
    });
  }

  function handleAddEducation() {
    if (!resume) return;
    setResume({
      ...resume,
      education: [
        ...resume.education,
        {
          id: `edu-${Date.now()}`,
          institution: '',
          degree: '',
          period: '',
        },
      ],
    });
  }

  function handleToggleResumeProject(projectId: string) {
    if (!resume) return;
    const exists = resume.selectedProjectIds.includes(projectId);
    setResume({
      ...resume,
      selectedProjectIds: exists
        ? resume.selectedProjectIds.filter((id) => id !== projectId)
        : [...resume.selectedProjectIds, projectId],
    });
  }

  async function handleChangeCredentials(e: FormEvent) {
    e.preventDefault();
    setPasswordMessage('');
    setPasswordError('');
    try {
      const res = await api.changeCredentials({
        newUsername: newUsername.trim(),
        currentPassword,
        newPassword,
      });
      setAuthStatus({ isAuthenticated: true, username: res.username });
      setCurrentPassword('');
      setNewPassword('');
      setPasswordMessage(t.settingsTab.authUpdatedMsg);
    } catch (err) {
      setPasswordError(err instanceof Error ? err.message : 'Error');
    }
  }

  function handleAddService() {
    if (!profile) return;
    const defaultTitle =
      lang === 'ru'
        ? 'Новое направление'
        : lang === 'en'
          ? 'New Capability'
          : 'Yangi xizmat yo‘nalishi';
    const item: ServiceItem = {
      id: `srv-${Date.now()}`,
      titleUz: defaultTitle,
      titleRu: defaultTitle,
      titleEn: defaultTitle,
      descUz: '',
      descRu: '',
      descEn: '',
    };
    setProfile({ ...profile, services: [...profile.services, item] });
  }

  function getServiceTitle(srv: ServiceItem): string {
    if (lang === 'ru') return srv.titleRu || srv.titleUz;
    if (lang === 'en') return srv.titleEn || srv.titleUz;
    return srv.titleUz;
  }

  function getServiceDesc(srv: ServiceItem): string {
    if (lang === 'ru') return srv.descRu || srv.descUz;
    if (lang === 'en') return srv.descEn || srv.descUz;
    return srv.descUz;
  }

  function handleUpdateActiveServiceTitle(id: string, value: string) {
    if (!profile) return;
    setProfile({
      ...profile,
      services: profile.services.map((s) => {
        if (s.id !== id) return s;
        if (lang === 'ru') return { ...s, titleRu: value };
        if (lang === 'en') return { ...s, titleEn: value };
        return { ...s, titleUz: value };
      }),
    });
  }

  function handleUpdateActiveServiceDesc(id: string, value: string) {
    if (!profile) return;
    setProfile({
      ...profile,
      services: profile.services.map((s) => {
        if (s.id !== id) return s;
        if (lang === 'ru') return { ...s, descRu: value };
        if (lang === 'en') return { ...s, descEn: value };
        return { ...s, descUz: value };
      }),
    });
  }

  function handleRemoveService(id: string) {
    if (!profile) return;
    setProfile({
      ...profile,
      services: profile.services.filter((s) => s.id !== id),
    });
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#09090B] flex items-center justify-center p-6">
        <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">...</p>
      </div>
    );
  }

  // LOGIN SCREEN
  if (!authStatus?.isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#09090B] text-[#111113] dark:text-white flex flex-col items-center justify-center p-4 sm:p-6 transition-colors duration-300 bg-dot-grid">
        <div className="w-full max-w-md flex items-center justify-between mb-4">
          <motion.button
            type="button"
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToSite}</span>
          </motion.button>

          <div className="flex items-center gap-2">
            <div className="flex items-center p-0.5 rounded-lg bg-[#EFEFE9] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A]">
              {(['uz', 'ru', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-[11px] font-semibold uppercase rounded-md cursor-pointer ${
                    lang === code
                      ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white'
                      : 'text-[#71717A]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className="w-8 h-8 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-[#FBBF24]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#2563EB]" />
              )}
            </motion.button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-md bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 sm:p-8 shadow-xl"
        >
          <div className="w-11 h-11 rounded-xl bg-[#111113] dark:bg-[#2563EB] text-white flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="font-display text-2xl font-bold text-[#111113] dark:text-white">
            {t.loginTitle}
          </h1>
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-2 leading-relaxed">
            {t.loginSubtitle}
          </p>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="dash-username"
                className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5"
              >
                {t.usernameLabel}
              </label>
              <input
                id="dash-username"
                type="text"
                required
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                placeholder="sirojbek developer"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="dash-password"
                className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5"
              >
                {t.passwordLabel}
              </label>
              <input
                id="dash-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
              />
            </div>

            {authError && (
              <p className="text-sm text-[#DC2626]" role="alert">
                {authError}
              </p>
            )}

            <motion.button
              type="submit"
              disabled={authSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-2.5 px-4 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {authSubmitting ? t.loggingInBtn : t.loginBtn}
            </motion.button>
          </form>
        </motion.div>
      </div>
    );
  }

  const displayProfile = profile ? localizeProfile(profile, lang) : null;
  const websiteProjects = projects.filter((p) => p.type === 'website');
  const botProjects = projects.filter((p) => p.type === 'bot');
  const unreadMessagesCount = messages.filter((m) => !m.read).length;
  const hasStarterProjects = projects.some((p) => p.isStarter);
  const websiteRatio =
    projects.length > 0 ? Math.round((websiteProjects.length / projects.length) * 100) : 50;

  const navItems: {
    id: DashboardTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: 'overview', label: t.tabs.overview, icon: LayoutDashboard },
    { id: 'websites', label: t.tabs.websites, icon: Globe, badge: websiteProjects.length },
    { id: 'bots', label: t.tabs.bots, icon: Bot, badge: botProjects.length },
    { id: 'profile', label: t.tabs.profile, icon: User },
    { id: 'socials', label: t.tabs.socials, icon: Share2 },
    { id: 'skills', label: t.tabs.skills, icon: Layers },
    { id: 'resume', label: t.tabs.resume, icon: FileText, badge: resume?.selectedProjectIds.length || undefined },
    { id: 'messages', label: t.tabs.messages, icon: Inbox, badge: unreadMessagesCount || undefined },
    { id: 'settings', label: t.tabs.settings, icon: Settings },
  ];

  const activeProjectsList = activeTab === 'websites' ? websiteProjects : botProjects;
  const filteredMessages =
    msgFilter === 'unread' ? messages.filter((m) => !m.read) : messages;

  return (
    <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#09090B] text-[#111113] dark:text-[#F4F4F5] flex flex-col lg:flex-row transition-colors duration-300">
      {/* Sidebar */}
      <aside className="lg:w-64 lg:shrink-0 bg-white dark:bg-[#111114] border-b lg:border-b-0 lg:border-r border-[#E4E4E7] dark:border-[#27272A] flex flex-col">
        <div className="px-5 h-16 border-b border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between">
          <span className="font-display text-base font-bold tracking-tight text-[#111113] dark:text-white">
            {t.title}
          </span>
          <button
            type="button"
            onClick={onBackToSite}
            className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToSite}</span>
          </button>
        </div>

        <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setActiveTab(item.id);
                  setProfileNotice('');
                  setProfileError('');
                  setResumeNotice('');
                  setResumeError('');
                  setSettingsNotice('');
                }}
                className={`relative flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dash-sidebar-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-[#111113] dark:bg-[#2563EB] rounded-lg"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2.5">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`relative z-10 text-xs font-mono tabular-nums ${
                      active ? 'text-white/85' : 'text-[#71717A] dark:text-[#A1A1AA]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>

        <div className="hidden lg:flex flex-col gap-2 p-4 mt-auto border-t border-[#E4E4E7] dark:border-[#27272A]">
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={onBackToSite}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.backToSite}</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleLogout}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.logout}</span>
          </motion.button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-[#111114] border-b border-[#E4E4E7] dark:border-[#27272A] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="text-sm text-[#71717A] dark:text-[#A1A1AA] truncate">
            <span>{t.breadcrumb}</span>
            <span className="mx-2">/</span>
            <span className="text-[#111113] dark:text-white font-medium">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="flex items-center p-0.5 rounded-lg bg-[#EFEFE9] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A]">
              {(['uz', 'ru', 'en'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2 py-1 text-[11px] font-semibold uppercase rounded-md cursor-pointer ${
                    lang === code
                      ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white'
                      : 'text-[#71717A]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              onClick={onToggleTheme}
              aria-label="Theme"
              className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#18181B] flex items-center justify-center cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FBBF24]" />
              ) : (
                <Moon className="w-4 h-4 text-[#2563EB]" />
              )}
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setEditingProject(null);
                setDefaultModalType(activeTab === 'bots' ? 'bot' : 'website');
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.addNewBtn}</span>
            </motion.button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-5xl w-full">
          {loadingData && !profile ? (
            <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">...</p>
          ) : (
            <>
              {/* 1. OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <motion.div
                  key={`tab-overview-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-8"
                >
                  <div>
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111113] dark:text-white">
                      {t.overview.welcome}, {displayProfile?.fullName}
                    </h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.overview.subtitle}
                    </p>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-[#E4E4E7] dark:divide-[#27272A]">
                    <div className="p-5">
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {t.overview.totalProjects}
                      </p>
                      <p className="font-display text-2xl font-bold mt-1 tabular-nums">
                        {projects.length}
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {t.overview.websitesCount}
                      </p>
                      <p className="font-display text-2xl font-bold mt-1 tabular-nums">
                        {websiteProjects.length}
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {t.overview.botsCount}
                      </p>
                      <p className="font-display text-2xl font-bold mt-1 tabular-nums">
                        {botProjects.length}
                      </p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {t.overview.unreadMessages}
                      </p>
                      <p className="font-display text-2xl font-bold text-[#2563EB] dark:text-[#3B82F6] mt-1 tabular-nums">
                        {unreadMessagesCount}
                      </p>
                    </div>
                  </div>

                  {/* Ratio Bar */}
                  <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6">
                    <div className="flex items-center justify-between text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] mb-3 tabular-nums">
                      <span>{t.overview.ratioTitle}</span>
                      <span>
                        {websiteProjects.length} {t.overview.websitesCount} · {botProjects.length}{' '}
                        {t.overview.botsCount}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-[#EFEFE9] dark:bg-[#18181B] overflow-hidden flex">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${websiteRatio}%` }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full bg-[#2563EB]"
                      />
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div>
                    <h2 className="text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-3">
                      {t.overview.quickActionsTitle}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <motion.button
                        type="button"
                        whileHover={{ y: -3, scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setEditingProject(null);
                          setDefaultModalType('website');
                          setModalOpen(true);
                        }}
                        className="p-5 bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-xl text-left hover:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        <Globe className="w-5 h-5 text-[#2563EB] mb-3" />
                        <p className="font-display text-base font-semibold">
                          {t.overview.addWebsite}
                        </p>
                        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
                          {t.overview.addWebsiteDesc}
                        </p>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -3, scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setEditingProject(null);
                          setDefaultModalType('bot');
                          setModalOpen(true);
                        }}
                        className="p-5 bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-xl text-left hover:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        <Bot className="w-5 h-5 text-[#2563EB] mb-3" />
                        <p className="font-display text-base font-semibold">{t.overview.addBot}</p>
                        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
                          {t.overview.addBotDesc}
                        </p>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -3, scale: 1.01 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setActiveTab('profile')}
                        className="p-5 bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-xl text-left hover:border-[#2563EB] transition-colors cursor-pointer"
                      >
                        <Camera className="w-5 h-5 text-[#2563EB] mb-3" />
                        <p className="font-display text-base font-semibold">
                          {profile?.photoUrl ? t.overview.editPhoto : t.overview.uploadPhoto}
                        </p>
                        <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-1">
                          {t.overview.uploadPhotoDesc}
                        </p>
                      </motion.button>
                    </div>
                  </div>

                  {/* Recent Projects & Messages */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5">
                      <h3 className="font-display text-base font-semibold mb-4">
                        {t.overview.recentProjects}
                      </h3>
                      <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                        {projects.slice(0, 4).map((p) => (
                          <div key={p.id} className="py-3 flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <p className="text-sm font-medium truncate">{p.title}</p>
                              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                                {p.type === 'bot'
                                  ? t.projectsList.typeBotLabel
                                  : t.projectsList.typeWebsiteLabel}{' '}
                                · {p.year}
                              </p>
                            </div>
                            {p.url && (
                              <a
                                href={p.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 text-[#71717A] hover:text-[#2563EB]"
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </a>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5">
                      <h3 className="font-display text-base font-semibold mb-4">
                        {t.overview.recentMessages}
                      </h3>
                      {messages.length === 0 ? (
                        <p className="text-sm text-[#71717A] dark:text-[#A1A1AA] py-4">
                          {t.overview.noMessagesYet}
                        </p>
                      ) : (
                        <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A]">
                          {messages.slice(0, 4).map((m) => (
                            <div key={m.id} className="py-3">
                              <div className="flex items-center justify-between text-xs text-[#71717A]">
                                <span className="font-medium text-[#111113] dark:text-white">
                                  {m.senderName}
                                </span>
                                <span className="uppercase font-mono">{m.platform}</span>
                              </div>
                              <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] truncate mt-1">
                                {m.message}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 2 & 3. WEBSITES OR BOTS MANAGER */}
              {(activeTab === 'websites' || activeTab === 'bots') && (
                <motion.div
                  key={`tab-${activeTab}-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="font-display text-2xl font-bold">
                        {activeTab === 'websites'
                          ? t.projectsList.websitesTitle
                          : t.projectsList.botsTitle}
                      </h1>
                      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                        {t.projectsList.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {hasStarterProjects && (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={handleClearStarterProjects}
                          className="px-3.5 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-xs font-medium text-[#DC2626] cursor-pointer"
                        >
                          {t.projectsList.clearStarter}
                        </motion.button>
                      )}
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => {
                          setEditingProject(null);
                          setDefaultModalType(activeTab === 'bots' ? 'bot' : 'website');
                          setModalOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>
                          {activeTab === 'bots'
                            ? t.projectsList.addBot
                            : t.projectsList.addWebsite}
                        </span>
                      </motion.button>
                    </div>
                  </div>

                  {activeProjectsList.length === 0 ? (
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-10 text-center">
                      <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                        {t.projectsList.empty}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl divide-y divide-[#E4E4E7] dark:divide-[#27272A] overflow-hidden">
                      {activeProjectsList.map((project) => (
                        <div
                          key={project.id}
                          className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAFAFA] dark:hover:bg-[#18181B]/60 transition-colors"
                        >
                          <div className="flex items-center gap-4 min-w-0">
                            <div className="w-20 h-14 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] overflow-hidden bg-[#F4F4F5] dark:bg-[#18181B] shrink-0">
                              <ImageWithFallback
                                src={project.imageUrl}
                                alt={project.title}
                                type={project.type}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] tabular-nums">
                                <span className="font-mono">{project.year}</span>
                                {project.featured && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#2563EB] dark:text-[#3B82F6] font-medium">
                                      {t.projectsList.featuredBadge}
                                    </span>
                                  </>
                                )}
                                {!project.published && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#D97706]">
                                      {t.projectsList.hiddenBadge}
                                    </span>
                                  </>
                                )}
                                {project.isStarter && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span>{t.projectsList.starterBadge}</span>
                                  </>
                                )}
                                {!project.url && !(project.type === 'bot' && project.botUsername) && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="text-[#D97706] dark:text-[#FBBF24] font-medium">
                                      {t.projectsList.missingUrlBadge}
                                    </span>
                                  </>
                                )}
                              </div>
                              <p className="font-display text-base font-semibold truncate mt-0.5">
                                {project.title}
                              </p>
                              <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] truncate">
                                {project.url || project.botUsername || project.shortDescription}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleToggleFeatured(project)}
                              title={t.projectsList.featuredBadge}
                              className={`p-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] cursor-pointer ${
                                project.featured
                                  ? 'text-[#F59E0B] bg-[#F59E0B]/10'
                                  : 'text-[#71717A] bg-white dark:bg-[#18181B]'
                              }`}
                            >
                              <Star className="w-4 h-4" />
                            </motion.button>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleTogglePublished(project)}
                              className="p-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white cursor-pointer"
                            >
                              {project.published ? (
                                <Eye className="w-4 h-4" />
                              ) : (
                                <EyeOff className="w-4 h-4" />
                              )}
                            </motion.button>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={() => {
                                setEditingProject(project);
                                setModalOpen(true);
                              }}
                              className="p-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#2563EB] cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </motion.button>

                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDeleteProject(project.id)}
                              className="p-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#DC2626]/10 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {/* 4. PROFILE & PHOTO TAB */}
              {activeTab === 'profile' && profile && (
                <motion.div
                  key={`tab-profile-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold">{t.profileTab.title}</h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.profileTab.subtitle}
                    </p>
                  </div>

                  {/* Photo Upload */}
                  <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <div className="w-28 h-28 rounded-2xl border border-[#E4E4E7] dark:border-[#27272A] bg-[#F2F2EE] dark:bg-[#18181B] overflow-hidden shrink-0 flex items-center justify-center">
                      {profile.photoUrl ? (
                        <img
                          src={profile.photoUrl}
                          alt={profile.fullName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <User className="w-10 h-10 text-[#71717A]" />
                      )}
                    </div>

                    <div className="space-y-2.5">
                      <h2 className="font-display text-base font-semibold">
                        {t.profileTab.photoTitle}
                      </h2>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] max-w-md">
                        {profile.photoUrl
                          ? t.profileTab.photoDescHas
                          : t.profileTab.photoDescEmpty}
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer">
                          <Camera className="w-3.5 h-3.5" />
                          <span>
                            {uploadingPhoto
                              ? '...'
                              : profile.photoUrl
                                ? t.profileTab.changeBtn
                                : t.profileTab.uploadBtn}
                          </span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={handlePhotoUpload}
                            disabled={uploadingPhoto}
                            className="hidden"
                          />
                        </label>

                        {profile.photoUrl && (
                          <button
                            type="button"
                            onClick={handleRemovePhoto}
                            className="px-3.5 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium text-[#DC2626] cursor-pointer"
                          >
                            {t.profileTab.removeBtn}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveProfilePayload(t.profileTab.savedNotice);
                    }}
                    className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.profileTab.brandNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={profile.brandName}
                          onChange={(e) =>
                            setProfile({ ...profile, brandName: e.target.value })
                          }
                          className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.profileTab.fullNameLabel}
                        </label>
                        <input
                          type="text"
                          required
                          value={profile.fullName}
                          onChange={(e) =>
                            setProfile({ ...profile, fullName: e.target.value })
                          }
                          className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.profileTab.roleLabel}
                        </label>
                        <input
                          type="text"
                          value={profile.roleTitle}
                          onChange={(e) =>
                            setProfile({ ...profile, roleTitle: e.target.value })
                          }
                          className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium mb-1.5">
                            {t.profileTab.locationLabel}
                          </label>
                          <input
                            type="text"
                            value={profile.location}
                            onChange={(e) =>
                              setProfile({ ...profile, location: e.target.value })
                            }
                            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5">
                            {t.profileTab.expLabel}
                          </label>
                          <input
                            type="text"
                            value={profile.experienceYears}
                            onChange={(e) =>
                              setProfile({ ...profile, experienceYears: e.target.value })
                            }
                            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        {t.profileTab.headlineLabel}
                      </label>
                      <input
                        type="text"
                        value={profile.headline}
                        onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        {t.profileTab.bioLabel}
                      </label>
                      <textarea
                        rows={2}
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB] resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        {t.profileTab.aboutLabel}
                      </label>
                      <textarea
                        rows={3}
                        value={profile.aboutText}
                        onChange={(e) =>
                          setProfile({ ...profile, aboutText: e.target.value })
                        }
                        className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB] resize-none"
                      />
                    </div>

                    {profileError && (
                      <p className="text-sm text-[#DC2626]" role="alert">
                        {profileError}
                      </p>
                    )}
                    {profileNotice && (
                      <div className="flex items-center gap-2 text-sm text-[#16A34A]">
                        <Check className="w-4 h-4" />
                        <span>{profileNotice}</span>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={savingProfile}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-6 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                      >
                        {savingProfile ? t.profileTab.savingBtn : t.profileTab.saveBtn}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* 5. TELEGRAM & INSTAGRAM SOCIALS TAB */}
              {activeTab === 'socials' && profile && (
                <motion.div
                  key={`tab-socials-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6 max-w-2xl"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold">{t.socialsTab.title}</h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.socialsTab.subtitle}
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveProfilePayload(t.socialsTab.savedNotice);
                    }}
                    className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-5"
                  >
                    <div>
                      <label className="flex items-center gap-2 text-xs font-medium mb-1.5">
                        <Send className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>{t.socialsTab.telegramLabel}</span>
                      </label>
                      <input
                        type="text"
                        value={profile.telegram}
                        onChange={(e) => setProfile({ ...profile, telegram: e.target.value })}
                        placeholder="https://t.me/sirojbek"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-xs font-medium mb-1.5">
                        <Instagram className="w-3.5 h-3.5 text-[#E11D48]" />
                        <span>{t.socialsTab.instagramLabel}</span>
                      </label>
                      <input
                        type="text"
                        value={profile.instagram}
                        onChange={(e) => setProfile({ ...profile, instagram: e.target.value })}
                        placeholder="https://instagram.com/sirojbek"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        {t.socialsTab.githubLabel}
                      </label>
                      <input
                        type="text"
                        value={profile.github}
                        onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                        placeholder="https://github.com/sirojbek"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    {profileNotice && (
                      <div className="flex items-center gap-2 text-sm text-[#16A34A]">
                        <Check className="w-4 h-4" />
                        <span>{profileNotice}</span>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={savingProfile}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-6 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        {t.socialsTab.saveBtn}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* 6. SKILLS & SERVICES TAB (Strictly in active language!) */}
              {activeTab === 'skills' && profile && (
                <motion.div
                  key={`tab-skills-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold">{t.skillsTab.title}</h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.skillsTab.subtitle}
                    </p>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveProfilePayload(t.skillsTab.savedNotice);
                    }}
                    className="space-y-6"
                  >
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6">
                      <label className="block text-xs font-medium mb-2">
                        {t.skillsTab.skillsLabel}
                      </label>
                      <input
                        type="text"
                        value={skillsText}
                        onChange={(e) => setSkillsText(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                      />
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-semibold">
                          {t.skillsTab.servicesHeading}
                        </h2>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={handleAddService}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-xs font-medium hover:border-[#2563EB] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.skillsTab.addServiceBtn}</span>
                        </motion.button>
                      </div>

                      {profile.services.map((srv) => (
                        <div
                          key={srv.id}
                          className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5 space-y-4"
                        >
                          <div>
                            <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1.5">
                              {t.skillsTab.serviceTitleLabel}
                            </label>
                            <input
                              type="text"
                              value={getServiceTitle(srv)}
                              onChange={(e) =>
                                handleUpdateActiveServiceTitle(srv.id, e.target.value)
                              }
                              className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1.5">
                              {t.skillsTab.serviceDescLabel}
                            </label>
                            <textarea
                              rows={2}
                              value={getServiceDesc(srv)}
                              onChange={(e) =>
                                handleUpdateActiveServiceDesc(srv.id, e.target.value)
                              }
                              className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg resize-none focus:outline-none focus:border-[#2563EB]"
                            />
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() => handleRemoveService(srv.id)}
                              className="text-xs text-[#DC2626] hover:underline cursor-pointer"
                            >
                              {t.skillsTab.removeServiceBtn}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {profileNotice && (
                      <div className="flex items-center gap-2 text-sm text-[#16A34A]">
                        <Check className="w-4 h-4" />
                        <span>{profileNotice}</span>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={savingProfile}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-6 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        {t.skillsTab.saveBtn}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* 7. RESUME (CV) EDITOR TAB */}
              {activeTab === 'resume' && resume && (
                <motion.div
                  key={`tab-resume-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold">{t.resumeTab.title}</h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.resumeTab.subtitle}
                    </p>
                  </div>

                  <form onSubmit={handleSaveResume} className="space-y-6">
                    {/* Basic CV details */}
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-4">
                      <h2 className="font-display text-base font-semibold">
                        {t.resumeTab.detailsHeading}
                      </h2>

                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.resumeTab.summaryLabel}
                        </label>
                        <textarea
                          rows={3}
                          value={resume.summary}
                          onChange={(e) => setResume({ ...resume, summary: e.target.value })}
                          placeholder={t.resumeTab.summaryPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB] resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium mb-1.5">
                            {t.resumeTab.phoneLabel}
                          </label>
                          <input
                            type="text"
                            value={resume.phone}
                            onChange={(e) => setResume({ ...resume, phone: e.target.value })}
                            placeholder="+998 90 123 45 67"
                            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5">
                            {t.resumeTab.emailLabel}
                          </label>
                          <input
                            type="email"
                            value={resume.email}
                            onChange={(e) => setResume({ ...resume, email: e.target.value })}
                            placeholder="name@example.com"
                            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium mb-1.5">
                            {t.resumeTab.languagesLabel}
                          </label>
                          <input
                            type="text"
                            value={resume.languagesSpoken}
                            onChange={(e) =>
                              setResume({ ...resume, languagesSpoken: e.target.value })
                            }
                            placeholder="O‘zbekcha · Ruscha · Inglizcha"
                            className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                          />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-6 pt-2">
                        <label className="inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={resume.showSkills}
                            onChange={(e) =>
                              setResume({ ...resume, showSkills: e.target.checked })
                            }
                            className="w-4 h-4 accent-[#2563EB] rounded"
                          />
                          <span>{t.resumeTab.showSkillsLabel}</span>
                        </label>
                        <label className="inline-flex items-center gap-2 text-xs sm:text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={resume.showServices}
                            onChange={(e) =>
                              setResume({ ...resume, showServices: e.target.checked })
                            }
                            className="w-4 h-4 accent-[#2563EB] rounded"
                          />
                          <span>{t.resumeTab.showServicesLabel}</span>
                        </label>
                      </div>
                    </div>

                    {/* Work Experience */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-semibold">
                          {t.resumeTab.expHeading}
                        </h2>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={handleAddExperience}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-xs font-medium hover:border-[#2563EB] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.resumeTab.addExpBtn}</span>
                        </motion.button>
                      </div>

                      {resume.experiences.map((exp) => (
                        <div
                          key={exp.id}
                          className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5 space-y-4"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.roleLabel}
                              </label>
                              <input
                                type="text"
                                value={exp.role}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    experiences: resume.experiences.map((x) =>
                                      x.id === exp.id ? { ...x, role: e.target.value } : x
                                    ),
                                  })
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.companyLabel}
                              </label>
                              <input
                                type="text"
                                value={exp.company}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    experiences: resume.experiences.map((x) =>
                                      x.id === exp.id ? { ...x, company: e.target.value } : x
                                    ),
                                  })
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.periodLabel}
                              </label>
                              <input
                                type="text"
                                value={exp.period}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    experiences: resume.experiences.map((x) =>
                                      x.id === exp.id ? { ...x, period: e.target.value } : x
                                    ),
                                  })
                                }
                                placeholder="2024 – 2026"
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                              {t.resumeTab.expDescLabel}
                            </label>
                            <textarea
                              rows={2}
                              value={exp.description}
                              onChange={(e) =>
                                setResume({
                                  ...resume,
                                  experiences: resume.experiences.map((x) =>
                                    x.id === exp.id ? { ...x, description: e.target.value } : x
                                  ),
                                })
                              }
                              className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg resize-none focus:outline-none focus:border-[#2563EB]"
                            />
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setResume({
                                  ...resume,
                                  experiences: resume.experiences.filter((x) => x.id !== exp.id),
                                })
                              }
                              className="text-xs text-[#DC2626] hover:underline cursor-pointer"
                            >
                              {t.resumeTab.removeBtn}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Education */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-semibold">
                          {t.resumeTab.eduHeading}
                        </h2>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={handleAddEducation}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#111114] text-xs font-medium hover:border-[#2563EB] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>{t.resumeTab.addEduBtn}</span>
                        </motion.button>
                      </div>

                      {resume.education.map((edu) => (
                        <div
                          key={edu.id}
                          className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-5 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.institutionLabel}
                              </label>
                              <input
                                type="text"
                                value={edu.institution}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    education: resume.education.map((x) =>
                                      x.id === edu.id ? { ...x, institution: e.target.value } : x
                                    ),
                                  })
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.degreeLabel}
                              </label>
                              <input
                                type="text"
                                value={edu.degree}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    education: resume.education.map((x) =>
                                      x.id === edu.id ? { ...x, degree: e.target.value } : x
                                    ),
                                  })
                                }
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-[#71717A] dark:text-[#A1A1AA] mb-1">
                                {t.resumeTab.periodLabel}
                              </label>
                              <input
                                type="text"
                                value={edu.period}
                                onChange={(e) =>
                                  setResume({
                                    ...resume,
                                    education: resume.education.map((x) =>
                                      x.id === edu.id ? { ...x, period: e.target.value } : x
                                    ),
                                  })
                                }
                                placeholder="2022 – 2026"
                                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg focus:outline-none focus:border-[#2563EB]"
                              />
                            </div>
                          </div>

                          <div className="flex justify-end">
                            <button
                              type="button"
                              onClick={() =>
                                setResume({
                                  ...resume,
                                  education: resume.education.filter((x) => x.id !== edu.id),
                                })
                              }
                              className="text-xs text-[#DC2626] hover:underline cursor-pointer"
                            >
                              {t.resumeTab.removeBtn}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Explicit Project Picker for Resume */}
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h2 className="font-display text-base font-semibold">
                            {t.resumeTab.projectsHeading} ({resume.selectedProjectIds.length}/{projects.length})
                          </h2>
                          <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                            {t.resumeTab.projectsHint}
                          </p>
                        </div>

                        {projects.length > 0 && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                setResume({
                                  ...resume,
                                  selectedProjectIds: projects.map((p) => p.id),
                                })
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium hover:border-[#2563EB] cursor-pointer"
                            >
                              {t.resumeTab.selectAllBtn}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setResume({ ...resume, selectedProjectIds: [] })
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium text-[#71717A] hover:text-[#DC2626] cursor-pointer"
                            >
                              {t.resumeTab.clearAllBtn}
                            </button>
                          </div>
                        )}
                      </div>

                      {projects.length === 0 ? (
                        <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                          {t.resumeTab.noProjectsHint}
                        </p>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {projects.map((p) => {
                            const checked = resume.selectedProjectIds.includes(p.id);
                            return (
                              <label
                                key={p.id}
                                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                                  checked
                                    ? 'border-[#2563EB] bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/[0.12]'
                                    : 'border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#18181B]'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => handleToggleResumeProject(p.id)}
                                  className="w-4 h-4 accent-[#2563EB] rounded mt-0.5 shrink-0"
                                />
                                <div className="min-w-0">
                                  <p className="text-sm font-medium text-[#111113] dark:text-white truncate">
                                    {p.title}
                                  </p>
                                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mt-0.5">
                                    {p.type === 'bot'
                                      ? t.projectsList.typeBotLabel
                                      : t.projectsList.typeWebsiteLabel}{' '}
                                    · {p.year}
                                  </p>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {resumeError && (
                      <p className="text-sm text-[#DC2626]" role="alert">
                        {resumeError}
                      </p>
                    )}
                    {resumeNotice && (
                      <div className="flex items-center gap-2 text-sm text-[#16A34A]">
                        <Check className="w-4 h-4" />
                        <span>{resumeNotice}</span>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={savingResume}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-6 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 cursor-pointer"
                      >
                        {savingResume ? t.resumeTab.savingBtn : t.resumeTab.saveBtn}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* 8. MESSAGES TAB */}
              {activeTab === 'messages' && (
                <motion.div
                  key={`tab-messages-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="font-display text-2xl font-bold">{t.messagesTab.title}</h1>
                      <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                        {t.messagesTab.subtitle}
                      </p>
                    </div>

                    <div className="inline-flex p-1 rounded-lg bg-[#EFEFE9] dark:bg-[#18181B]">
                      <button
                        type="button"
                        onClick={() => setMsgFilter('all')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                          msgFilter === 'all'
                            ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white'
                            : 'text-[#71717A]'
                        }`}
                      >
                        {t.messagesTab.all} ({messages.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setMsgFilter('unread')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                          msgFilter === 'unread'
                            ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white'
                            : 'text-[#71717A]'
                        }`}
                      >
                        {t.messagesTab.unread} ({unreadMessagesCount})
                      </button>
                    </div>
                  </div>

                  {filteredMessages.length === 0 ? (
                    <div className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-10 text-center">
                      <p className="text-sm text-[#71717A] dark:text-[#A1A1AA]">
                        {t.messagesTab.empty}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredMessages.map((msg) => {
                        const cleanHandle = msg.contactHandle.replace(/^@/, '');
                        const replyUrl =
                          msg.platform === 'instagram'
                            ? `https://instagram.com/${cleanHandle}`
                            : `https://t.me/${cleanHandle}`;

                        return (
                          <div
                            key={msg.id}
                            className={`bg-white dark:bg-[#111114] border rounded-xl p-5 ${
                              msg.read
                                ? 'border-[#E4E4E7] dark:border-[#27272A]'
                                : 'border-[#2563EB]'
                            }`}
                          >
                            <div className="flex flex-wrap items-start justify-between gap-4">
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA]">
                                  <span className="font-semibold text-[#111113] dark:text-white text-sm">
                                    {msg.senderName}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="uppercase font-medium text-[#2563EB]">
                                    {msg.platform}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <a
                                    href={replyUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono hover:underline"
                                  >
                                    {msg.contactHandle}
                                  </a>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">
                                    {new Date(msg.createdAt).toLocaleDateString()}
                                  </span>
                                  {!msg.read && (
                                    <>
                                      <span aria-hidden="true">·</span>
                                      <span className="text-[#2563EB] font-medium">
                                        {t.messagesTab.newBadge}
                                      </span>
                                    </>
                                  )}
                                </div>
                                <p className="text-sm text-[#3F3F46] dark:text-[#D4D4D8] mt-3 whitespace-pre-line">
                                  {msg.message}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleToggleMessageRead(msg)}
                                  className="px-3 py-1.5 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium cursor-pointer"
                                >
                                  {msg.read ? t.messagesTab.markUnread : t.messagesTab.markRead}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteMessage(msg.id)}
                                  className="p-1.5 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-[#DC2626] cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}

              {/* 8. SETTINGS TAB (Without JSON Export) */}
              {activeTab === 'settings' && settings && (
                <motion.div
                  key={`tab-settings-${lang}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24 }}
                  className="space-y-6 max-w-2xl"
                >
                  <div>
                    <h1 className="font-display text-2xl font-bold">{t.settingsTab.title}</h1>
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] mt-1">
                      {t.settingsTab.subtitle}
                    </p>
                  </div>

                  {/* Appearance + Telegram Bot Alerts */}
                  <form
                    onSubmit={handleSaveSettings}
                    className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-6"
                  >
                    <h2 className="font-display text-base font-semibold">
                      {t.settingsTab.appearanceTitle}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.settingsTab.defaultLangLabel}
                        </label>
                        <select
                          value={settings.defaultLang}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              defaultLang: e.target.value as Language,
                            })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                        >
                          <option value="uz">{t.settingsTab.langUzOption}</option>
                          <option value="ru">{t.settingsTab.langRuOption}</option>
                          <option value="en">{t.settingsTab.langEnOption}</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.settingsTab.defaultThemeLabel}
                        </label>
                        <select
                          value={settings.defaultTheme}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              defaultTheme: e.target.value as ThemeMode,
                            })
                          }
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                        >
                          <option value="dark">{t.settingsTab.themeDarkOption}</option>
                          <option value="light">{t.settingsTab.themeLightOption}</option>
                        </select>
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.showIntroAnimation}
                        onChange={(e) =>
                          setSettings({
                            ...settings,
                            showIntroAnimation: e.target.checked,
                          })
                        }
                        className="w-4 h-4 accent-[#2563EB] rounded"
                      />
                      <span>{t.settingsTab.introAnimLabel}</span>
                    </label>

                    <div className="pt-5 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-4">
                      <label className="flex items-center gap-2.5 text-sm font-medium cursor-pointer">
                        <input
                          type="checkbox"
                          checked={settings.telegramNotifyEnabled}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              telegramNotifyEnabled: e.target.checked,
                            })
                          }
                          className="w-4 h-4 accent-[#2563EB] rounded"
                        />
                        <span>{t.settingsTab.tgNotifyTitle}</span>
                      </label>
                      <p className="text-xs text-[#71717A] dark:text-[#A1A1AA]">
                        {t.settingsTab.tgNotifyDesc}
                      </p>

                      {settings.telegramNotifyEnabled && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-medium mb-1.5">
                              {t.settingsTab.tgTokenLabel}
                            </label>
                            <input
                              type="password"
                              value={settings.telegramBotToken}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  telegramBotToken: e.target.value,
                                })
                              }
                              placeholder="123456:ABC..."
                              className="w-full px-3.5 py-2 text-sm font-mono bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-medium mb-1.5">
                              {t.settingsTab.tgChatIdLabel}
                            </label>
                            <input
                              type="text"
                              value={settings.telegramChatId}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  telegramChatId: e.target.value,
                                })
                              }
                              placeholder="123456789"
                              className="w-full px-3.5 py-2 text-sm font-mono bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {settingsNotice && (
                      <div className="flex items-center gap-2 text-sm text-[#16A34A]">
                        <Check className="w-4 h-4" />
                        <span>{settingsNotice}</span>
                      </div>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        disabled={savingSettings}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] cursor-pointer"
                      >
                        {t.settingsTab.saveSettingsBtn}
                      </motion.button>
                    </div>
                  </form>

                  {/* Security Credentials */}
                  <form
                    onSubmit={handleChangeCredentials}
                    className="bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl p-6 space-y-4"
                  >
                    <h2 className="font-display text-base font-semibold">
                      {t.settingsTab.securityTitle}
                    </h2>

                    <div>
                      <label className="block text-xs font-medium mb-1.5">
                        {t.settingsTab.newUsernameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.settingsTab.currentPassLabel}
                        </label>
                        <input
                          type="password"
                          required
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium mb-1.5">
                          {t.settingsTab.newPassLabel}
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg"
                        />
                      </div>
                    </div>

                    {passwordError && (
                      <p className="text-sm text-[#DC2626]" role="alert">
                        {passwordError}
                      </p>
                    )}
                    {passwordMessage && (
                      <p className="text-sm text-[#16A34A]" role="status">
                        {passwordMessage}
                      </p>
                    )}

                    <div className="flex justify-end">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="px-5 py-2.5 rounded-lg bg-[#111113] dark:bg-[#27272A] text-white text-sm font-medium hover:bg-[#2563EB] transition-colors cursor-pointer"
                      >
                        {t.settingsTab.updateAuthBtn}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}
            </>
          )}
        </main>
      </div>

      <ProjectFormModal
        open={modalOpen}
        initialProject={editingProject}
        defaultType={defaultModalType}
        t={t.projectForm}
        onClose={() => setModalOpen(false)}
        onSaved={(saved, isEdit) => {
          if (isEdit) {
            setProjects((prev) => prev.map((p) => (p.id === saved.id ? saved : p)));
          } else {
            setProjects((prev) => [saved, ...prev]);
          }
          onPortfolioChanged();
        }}
      />
    </div>
  );
}
