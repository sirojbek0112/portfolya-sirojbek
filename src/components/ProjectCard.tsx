import { motion } from 'motion/react';
import { ArrowUpRight, Bot, Globe } from 'lucide-react';
import type { Translations } from '../i18n';
import type { Project } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface ProjectCardProps {
  project: Project;
  index: number;
  t: Translations['projects'];
  onOpenDetails: (project: Project) => void;
}

export function resolveProjectUrl(project: Project): string {
  const raw = (project.url || '').trim();
  if (raw) {
    if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('tg://')) {
      return raw;
    }
    if (raw.startsWith('@')) {
      return `https://t.me/${raw.slice(1).replace(/[^a-zA-Z0-9_]/g, '')}`;
    }
    return `https://${raw.replace(/^\/+/, '')}`;
  }
  if (project.type === 'bot' && project.botUsername) {
    return `https://t.me/${project.botUsername.replace(/^@/, '')}`;
  }
  return '';
}

export function ProjectCard({ project, index, t, onOpenDetails }: ProjectCardProps) {
  const resolvedUrl = resolveProjectUrl(project);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5 }}
      className="group bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-2xl overflow-hidden flex flex-col shadow-xs hover:shadow-xl hover:shadow-[#2563EB]/5 transition-all duration-200"
    >
      <button
        type="button"
        onClick={() => onOpenDetails(project)}
        className="aspect-[4/3] w-full bg-[#F1F1EE] dark:bg-[#18181B] overflow-hidden border-b border-[#E4E4E7] dark:border-[#27272A] block text-left cursor-pointer relative"
      >
        <ImageWithFallback
          src={project.imageUrl}
          alt={project.title}
          title={project.title}
          type={project.type}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      </button>

      <div className="p-6 flex-1 flex flex-col">
        {/* Clean unboxed metadata */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#71717A] dark:text-[#A1A1AA] tabular-nums">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#111113] dark:text-[#F4F4F5]">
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
              <span className="font-mono">{project.botUsername}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span className="font-mono">{project.year}</span>
        </div>

        {/* Project Name: clicking the title opens live site/bot in a new browser tab */}
        <h3 className="font-display text-xl font-bold tracking-tight text-[#111113] dark:text-white mt-2.5">
          {resolvedUrl ? (
            <a
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={t.clickTitleHint}
              className="inline-flex items-center gap-1.5 hover:text-[#2563EB] dark:hover:text-[#3B82F6] hover:underline underline-offset-4 transition-colors"
            >
              <span>{project.title}</span>
              <ArrowUpRight className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] opacity-75 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className="text-left hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors cursor-pointer"
            >
              {project.title}
            </button>
          )}
        </h3>

        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className="text-left cursor-pointer mt-2"
        >
          <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </button>

        {project.techStack.length > 0 && (
          <p className="text-xs font-mono text-[#71717A] dark:text-[#71717A] mt-4">
            {project.techStack.join(' · ')}
          </p>
        )}

        <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-[#F4F4F5] dark:border-[#1E1E22]">
          <motion.button
            type="button"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => onOpenDetails(project)}
            className="text-sm font-medium text-[#111113] dark:text-[#E4E4E7] hover:text-[#2563EB] dark:hover:text-[#3B82F6] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.detailsBtn}
          </motion.button>

          {resolvedUrl ? (
            <motion.a
              href={resolvedUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#111113] dark:bg-[#2563EB] text-white text-xs font-medium hover:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{project.type === 'bot' ? t.openBotBtn : t.openSiteBtn}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.a>
          ) : (
            <span className="text-xs text-[#D97706] dark:text-[#FBBF24] font-medium">
              {t.noUrlNotice}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
