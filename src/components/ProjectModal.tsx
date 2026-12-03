import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Bot, Check, Globe, X } from 'lucide-react';
import type { Translations } from '../i18n';
import type { Project } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { resolveProjectUrl } from './ProjectCard';

interface ProjectModalProps {
  project: Project | null;
  t: Translations['projects'];
  onClose: () => void;
}

export function ProjectModal({ project, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  const resolvedUrl = project ? resolveProjectUrl(project) : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl overflow-hidden shadow-2xl my-auto"
          >
            <div className="relative aspect-[16/10] bg-[#F1F1EE] dark:bg-[#18181B] overflow-hidden border-b border-[#E4E4E7] dark:border-[#27272A]">
              <ImageWithFallback
                src={project.imageUrl}
                alt={project.title}
                title={project.title}
                type={project.type}
                className="w-full h-full object-cover"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={onClose}
                aria-label={t.closeBtn}
                className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white/95 dark:bg-[#111114]/95 text-[#111113] dark:text-white border border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-center hover:bg-[#111113] hover:text-white dark:hover:bg-[#2563EB] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] font-mono tabular-nums">
                <span className="inline-flex items-center gap-1.5 text-[#111113] dark:text-white font-medium font-sans">
                  {project.type === 'bot' ? (
                    <Bot className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                  ) : (
                    <Globe className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#3B82F6]" />
                  )}
                  {project.type === 'bot' ? t.typeBot : t.typeWebsite}
                </span>
                {project.botUsername && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.botUsername}</span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>

              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111113] dark:text-white mt-3 text-balance"
              >
                {resolvedUrl ? (
                  <a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors"
                  >
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 shrink-0" />
                  </a>
                ) : (
                  project.title
                )}
              </h2>

              <p className="text-[#52525B] dark:text-[#A1A1AA] text-base leading-relaxed mt-4 whitespace-pre-line">
                {project.fullDescription || project.shortDescription}
              </p>

              {project.highlights.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <h3 className="text-sm font-semibold text-[#111113] dark:text-white mb-3">
                    {t.modalFeatures}
                  </h3>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#3F3F46] dark:text-[#D4D4D8]"
                      >
                        <Check className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.techStack.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <p className="text-xs text-[#71717A] dark:text-[#A1A1AA] mb-1.5">
                    {t.modalTech}
                  </p>
                  <p className="text-sm font-mono text-[#111113] dark:text-[#E4E4E7]">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA] hover:text-[#111113] dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t.closeBtn}
                </motion.button>

                {resolvedUrl ? (
                  <motion.a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{project.type === 'bot' ? t.openBotBtn : t.openSiteBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                ) : (
                  <span className="text-xs font-medium text-[#D97706] dark:text-[#FBBF24]">
                    {t.noUrlNotice}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
