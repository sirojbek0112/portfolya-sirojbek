import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, Globe, Trash2, Upload, X } from 'lucide-react';
import { api } from '../api';
import type { Translations } from '../i18n';
import type { Project, ProjectType } from '../types';
import { prepareImageForUpload } from '../utils/imageUpload';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectFormModalProps {
  open: boolean;
  initialProject: Project | null;
  defaultType?: ProjectType;
  t: Translations['dashboard']['projectForm'];
  onClose: () => void;
  onSaved: (project: Project, isEdit: boolean) => void;
}

export function ProjectFormModal({
  open,
  initialProject,
  defaultType = 'website',
  t,
  onClose,
  onSaved,
}: ProjectFormModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<ProjectType>(defaultType);
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [url, setUrl] = useState('');
  const [botUsername, setBotUsername] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [techInput, setTechInput] = useState('');
  const [highlightsInput, setHighlightsInput] = useState('');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [featured, setFeatured] = useState(false);
  const [published, setPublished] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialProject) {
      setTitle(initialProject.title);
      setType(initialProject.type);
      setShortDescription(initialProject.shortDescription);
      setFullDescription(initialProject.fullDescription);
      setUrl(initialProject.url);
      setBotUsername(initialProject.botUsername ?? '');
      setImageUrl(initialProject.imageUrl);
      setTechInput(initialProject.techStack.join(', '));
      setHighlightsInput(initialProject.highlights.join('\n'));
      setYear(initialProject.year);
      setFeatured(initialProject.featured);
      setPublished(initialProject.published);
    } else {
      setTitle('');
      setType(defaultType);
      setShortDescription('');
      setFullDescription('');
      setUrl('');
      setBotUsername('');
      setImageUrl('');
      setTechInput('');
      setHighlightsInput('');
      setYear(String(new Date().getFullYear()));
      setFeatured(false);
      setPublished(true);
    }
    setError('');
  }, [open, initialProject, defaultType]);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const prepared = await prepareImageForUpload(file);
      const res = await api.uploadImage(prepared, file.name);
      setImageUrl(res.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Rasm yuklashda xatolik.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    const cleanUrl = url.trim();
    const cleanBotUsername = type === 'bot' ? botUsername.trim() : '';
    const effectiveUrl =
      cleanUrl ||
      (type === 'bot' && cleanBotUsername
        ? `https://t.me/${cleanBotUsername.replace(/^@/, '')}`
        : '');

    if (!effectiveUrl) {
      setError(t.urlRequiredError);
      return;
    }

    setSaving(true);

    const payload = {
      title: title.trim(),
      type,
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription.trim() || shortDescription.trim(),
      url: effectiveUrl,
      botUsername: cleanBotUsername,
      imageUrl: imageUrl.trim(),
      techStack: techInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsInput
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      year: year.trim() || String(new Date().getFullYear()),
      featured,
      published,
    };

    try {
      if (initialProject) {
        const res = await api.updateProject(initialProject.id, payload);
        onSaved(res.project, true);
      } else {
        const res = await api.createProject(payload);
        onSaved(res.project, false);
      }
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Saqlashda xatolik yuz berdi.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="project-form-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-form-title"
        >
          <motion.div
            key="project-form-panel"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl shadow-2xl my-auto overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between">
              <h2
                id="project-form-title"
                className="font-display text-lg font-bold text-[#111113] dark:text-white"
              >
                {initialProject ? t.editTitle : t.addTitle}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.cancelBtn}
                className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-center text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              <div>
                <label className="block text-xs font-medium text-[#52525B] dark:text-[#A1A1AA] mb-2">
                  {t.typeLabel}
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F4F5] dark:bg-[#18181B] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setType('website')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      type === 'website'
                        ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white shadow-xs'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    <Globe className="w-4 h-4 text-[#2563EB]" />
                    <span>{t.typeWebsiteOption}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setType('bot')}
                    className={`flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                      type === 'bot'
                        ? 'bg-white dark:bg-[#27272A] text-[#111113] dark:text-white shadow-xs'
                        : 'text-[#52525B] dark:text-[#A1A1AA]'
                    }`}
                  >
                    <Bot className="w-4 h-4 text-[#2563EB]" />
                    <span>{t.typeBotOption}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                    {t.yearLabel}
                  </label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm font-mono tabular-nums bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                    {type === 'bot' ? t.urlLabelBot : t.urlLabelSite}
                  </label>
                  <input
                    type="text"
                    required={type === 'website'}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={type === 'bot' ? 'https://t.me/bot' : 'https://sayt.uz'}
                    className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                {type === 'bot' ? (
                  <div>
                    <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                      {t.botUsernameLabel}
                    </label>
                    <input
                      type="text"
                      value={botUsername}
                      onChange={(e) => setBotUsername(e.target.value)}
                      placeholder="@bot_username"
                      className="w-full px-3.5 py-2 text-sm font-mono bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                      {t.techLabel}
                    </label>
                    <input
                      type="text"
                      value={techInput}
                      onChange={(e) => setTechInput(e.target.value)}
                      placeholder="React, TypeScript, Node.js"
                      className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                )}
              </div>

              {type === 'bot' && (
                <div>
                  <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                    {t.techLabel}
                  </label>
                  <input
                    type="text"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Node.js, Telegraf, PostgreSQL"
                    className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                  {t.shortDescLabel}
                </label>
                <textarea
                  rows={2}
                  required
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                  {t.fullDescLabel}
                </label>
                <textarea
                  rows={3}
                  value={fullDescription}
                  onChange={(e) => setFullDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                  {t.highlightsLabel}
                </label>
                <textarea
                  rows={3}
                  value={highlightsInput}
                  onChange={(e) => setHighlightsInput(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB] resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111113] dark:text-white mb-1.5">
                  {t.imageLabel}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                  <div className="sm:col-span-5 aspect-[4/3] rounded-xl border border-[#E4E4E7] dark:border-[#27272A] overflow-hidden bg-[#F4F4F5] dark:bg-[#18181B]">
                    <ImageWithFallback
                      src={imageUrl}
                      alt={title || 'Preview'}
                      title={title || ''}
                      type={type}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7 space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111113] dark:bg-[#2563EB] text-white text-xs font-medium hover:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>{uploading ? t.uploadingImgBtn : t.uploadImgBtn}</span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp,image/gif"
                          onChange={handleFileUpload}
                          disabled={uploading}
                          className="hidden"
                        />
                      </label>

                      {imageUrl && (
                        <button
                          type="button"
                          onClick={() => setImageUrl('')}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-xs font-medium text-[#DC2626] hover:bg-[#FEF2F2] dark:hover:bg-[#DC2626]/10 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{t.removeImgBtn}</span>
                        </button>
                      )}
                    </div>

                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder={t.imgUrlPlaceholder}
                      className="w-full px-3 py-2 text-xs bg-[#FAFAFA] dark:bg-[#18181B] border border-[#E4E4E7] dark:border-[#27272A] rounded-lg text-[#111113] dark:text-white focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-[#111113] dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={published}
                    onChange={(e) => setPublished(e.target.checked)}
                    className="w-4 h-4 accent-[#2563EB] rounded"
                  />
                  <span>{t.publishedCheck}</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-[#111113] dark:text-white cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#2563EB] rounded"
                  />
                  <span>{t.featuredCheck}</span>
                </label>
              </div>

              {error && (
                <p className="text-sm text-[#DC2626]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <motion.button
                  type="submit"
                  disabled={saving || uploading}
                  whileTap={{ scale: 0.97 }}
                  className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {saving ? t.savingBtn : initialProject ? t.saveBtn : t.createBtn}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
