import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bot,
  Briefcase,
  Download,
  FileText,
  Globe,
  GraduationCap,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  User,
  X,
} from 'lucide-react';
import { localizeProfile, localizeProject, TRANSLATIONS } from '../i18n';
import type { Language, Profile, Project, ResumeConfig } from '../types';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  projects: Project[];
  resume: ResumeConfig;
  lang: Language;
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 4
): number {
  const words = text.split(/\s+/).filter(Boolean);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = words[i];
      currentY += lineHeight;
      lineCount += 1;
      if (lineCount >= maxLines) break;
    } else {
      line = testLine;
    }
  }
  if (line && lineCount < maxLines) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export function ResumeModal({
  open,
  onClose,
  profile,
  projects,
  resume,
  lang,
}: ResumeModalProps) {
  const t = TRANSLATIONS[lang].resume;
  const locProfile = localizeProfile(profile, lang);
  const selectedProjects = projects
    .filter((p) => resume.selectedProjectIds.includes(p.id))
    .map((p) => localizeProject(p, lang))
    .slice(0, 5);
  const summaryText = resume.summary.trim() || locProfile.aboutText || locProfile.bio;
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  async function handleDownloadPng() {
    setDownloading(true);
    try {
      const width = 1240;
      const height = 1754;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // White A4 background
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);

      // Top dark architectural header band
      ctx.fillStyle = '#111114';
      ctx.fillRect(0, 0, width, 326);

      // Cobalt top accent bar
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(0, 0, width, 10);

      // Portrait / Monogram frame on left of header
      const boxX = 76;
      const boxY = 68;
      const boxSize = 188;
      if (locProfile.photoUrl) {
        try {
          const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.onload = () => resolve(image);
            image.onerror = reject;
            image.src = locProfile.photoUrl;
          });
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxSize, boxSize, 20);
          ctx.clip();
          const scale = Math.max(boxSize / img.width, boxSize / img.height);
          const drawW = img.width * scale;
          const drawH = img.height * scale;
          ctx.drawImage(
            img,
            boxX + (boxSize - drawW) / 2,
            boxY + (boxSize - drawH) / 2,
            drawW,
            drawH
          );
          ctx.restore();
        } catch {
          ctx.fillStyle = '#1E1E24';
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxSize, boxSize, 20);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = '#1E1E24';
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxSize, boxSize, 20);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 72px "Bricolage Grotesque", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          (locProfile.fullName || 'S').charAt(0).toUpperCase(),
          boxX + boxSize / 2,
          boxY + boxSize / 2
        );
        ctx.textAlign = 'left';
        ctx.textBaseline = 'alphabetic';
      }

      // Header text
      const textStartX = 304;
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 52px "Bricolage Grotesque", sans-serif';
      ctx.fillText(locProfile.fullName, textStartX, 126);

      ctx.fillStyle = '#60A5FA';
      ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(locProfile.roleTitle, textStartX, 172);

      ctx.fillStyle = '#A1A1AA';
      ctx.font = '400 19px "Plus Jakarta Sans", sans-serif';
      const metaLine = [
        locProfile.location,
        `${t.experienceLabel}: ${locProfile.experienceYears || '3+'} ${t.yearsLabel}`,
      ]
        .filter(Boolean)
        .join('   ·   ');
      ctx.fillText(metaLine, textStartX, 214);

      const tgHandle = locProfile.telegram ? locProfile.telegram.replace(/^https?:\/\//, '') : '';
      const igHandle = locProfile.instagram ? locProfile.instagram.replace(/^https?:\/\//, '') : '';
      const contactLine = [resume.phone, resume.email, tgHandle, igHandle]
        .filter(Boolean)
        .slice(0, 3)
        .join('   ·   ');
      if (contactLine) {
        ctx.fillStyle = '#E4E4E7';
        ctx.font = '500 17px "JetBrains Mono", monospace';
        ctx.fillText(contactLine, textStartX, 256);
      }

      // Left column (Summary, Skills, Languages, Services)
      const leftX = 76;
      const leftW = 370;
      let leftY = 390;

      ctx.fillStyle = '#2563EB';
      ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
      ctx.fillText(t.summaryHeading.toUpperCase(), leftX, leftY);
      leftY += 32;

      ctx.fillStyle = '#3F3F46';
      ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
      leftY = wrapText(ctx, summaryText, leftX, leftY, leftW, 27, 7);
      leftY += 34;

      if (resume.languagesSpoken.trim()) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.languagesHeading.toUpperCase(), leftX, leftY);
        leftY += 30;
        ctx.fillStyle = '#111113';
        ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
        leftY = wrapText(ctx, resume.languagesSpoken, leftX, leftY, leftW, 26, 3);
        leftY += 28;
      }

      if (resume.showSkills && locProfile.skills.length > 0) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.skillsHeading.toUpperCase(), leftX, leftY);
        leftY += 32;

        ctx.fillStyle = '#111113';
        ctx.font = '500 18px "JetBrains Mono", monospace';
        for (const skill of locProfile.skills.slice(0, 10)) {
          ctx.fillText(`•  ${skill}`, leftX, leftY);
          leftY += 30;
        }
        leftY += 28;
      }

      if (resume.showServices && locProfile.services.length > 0) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.servicesHeading.toUpperCase(), leftX, leftY);
        leftY += 30;

        for (const srv of locProfile.services.slice(0, 3)) {
          const sTitle =
            lang === 'ru'
              ? srv.titleRu || srv.titleUz
              : lang === 'en'
                ? srv.titleEn || srv.titleUz
                : srv.titleUz;
          ctx.fillStyle = '#111113';
          ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
          leftY = wrapText(ctx, sTitle, leftX, leftY, leftW, 25, 2);
          leftY += 8;
        }
      }

      // Vertical divider
      ctx.strokeStyle = '#E4E4E7';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(492, 370);
      ctx.lineTo(492, height - 80);
      ctx.stroke();

      // Right column (Work Experience, Education, Selected Projects)
      const rightX = 536;
      const rightW = width - rightX - 76;
      let rightY = 390;

      if (resume.experiences.length > 0) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.workExpHeading.toUpperCase(), rightX, rightY);
        rightY += 34;

        for (const exp of resume.experiences.slice(0, 4)) {
          ctx.fillStyle = '#111113';
          ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
          ctx.fillText(exp.role || exp.company, rightX, rightY);
          rightY += 28;

          const sub = [exp.company, exp.period].filter(Boolean).join('  ·  ');
          if (sub) {
            ctx.fillStyle = '#71717A';
            ctx.font = '500 16px "JetBrains Mono", monospace';
            ctx.fillText(sub, rightX, rightY);
            rightY += 26;
          }

          if (exp.description) {
            ctx.fillStyle = '#52525B';
            ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
            rightY = wrapText(ctx, exp.description, rightX, rightY, rightW, 25, 3);
          }
          rightY += 18;
        }
        rightY += 10;
      }

      if (resume.education.length > 0) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.educationHeading.toUpperCase(), rightX, rightY);
        rightY += 34;

        for (const edu of resume.education.slice(0, 3)) {
          ctx.fillStyle = '#111113';
          ctx.font = '700 21px "Bricolage Grotesque", sans-serif';
          ctx.fillText(edu.institution || edu.degree, rightX, rightY);
          rightY += 26;

          const sub = [edu.degree, edu.period].filter(Boolean).join('  ·  ');
          if (sub) {
            ctx.fillStyle = '#52525B';
            ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
            ctx.fillText(sub, rightX, rightY);
            rightY += 24;
          }
          rightY += 12;
        }
        rightY += 10;
      }

      if (selectedProjects.length > 0 && rightY < height - 180) {
        ctx.fillStyle = '#2563EB';
        ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
        ctx.fillText(t.projectsHeading.toUpperCase(), rightX, rightY);
        rightY += 36;

        for (const proj of selectedProjects) {
          if (rightY > height - 140) break;
          ctx.fillStyle = '#71717A';
          ctx.font = '500 15px "JetBrains Mono", monospace';
          const kindLabel = proj.type === 'bot' ? t.botType : t.websiteType;
          ctx.fillText(`${kindLabel}  ·  ${proj.year}`, rightX, rightY);
          rightY += 28;

          ctx.fillStyle = '#111113';
          ctx.font = '700 22px "Bricolage Grotesque", sans-serif';
          ctx.fillText(proj.title, rightX, rightY);
          rightY += 28;

          ctx.fillStyle = '#52525B';
          ctx.font = '400 17px "Plus Jakarta Sans", sans-serif';
          rightY = wrapText(ctx, proj.shortDescription, rightX, rightY, rightW, 24, 2);

          if (proj.techStack.length > 0) {
            rightY += 4;
            ctx.fillStyle = '#2563EB';
            ctx.font = '500 15px "JetBrains Mono", monospace';
            ctx.fillText(proj.techStack.join(' · '), rightX, rightY);
            rightY += 22;
          }

          rightY += 20;
          ctx.strokeStyle = '#F4F4F5';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(rightX, rightY - 10);
          ctx.lineTo(width - 76, rightY - 10);
          ctx.stroke();
          rightY += 10;
        }
      }

      // Footer
      ctx.fillStyle = '#71717A';
      ctx.font = '400 16px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${locProfile.fullName} — Curriculum Vitae`, 76, height - 48);

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      const safeName = (locProfile.fullName || 'Resume').replace(/[^a-zA-Z0-9_-]/g, '_');
      a.download = `${safeName}_Resume.png`;
      a.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            key="resume-modal-sheet"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-white dark:bg-[#111114] border border-[#E4E4E7] dark:border-[#27272A] rounded-2xl overflow-hidden shadow-2xl my-4"
          >
            {/* Modal Action Bar */}
            <div className="px-5 py-4 border-b border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-3 bg-[#FAFAFA] dark:bg-[#141418]">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#2563EB]" />
                <span className="font-display text-sm sm:text-base font-bold text-[#111113] dark:text-white">
                  {t.modalTitle}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  disabled={downloading}
                  onClick={handleDownloadPng}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.downloadPng}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111113] dark:bg-[#27272A] text-white text-xs font-medium hover:bg-[#2563EB] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t.printPdf}</span>
                </motion.button>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeBtn}
                  className="w-9 h-9 rounded-lg border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#18181B] text-[#111113] dark:text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Designer A4 Printable Resume Sheet */}
            <div className="p-4 sm:p-8 bg-[#EFEFE9] dark:bg-[#09090B] max-h-[80vh] overflow-y-auto">
              <div
                id="printable-resume"
                className="bg-white text-[#111113] rounded-xl border border-[#E4E4E7] overflow-hidden shadow-lg max-w-[820px] mx-auto"
              >
                {/* Top Accent + Editorial Dark Header */}
                <div className="h-1.5 bg-[#2563EB]" />
                <div className="bg-[#111114] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-24 h-24 rounded-2xl bg-[#1E1E24] border border-[#27272A] overflow-hidden shrink-0 flex items-center justify-center">
                    {locProfile.photoUrl ? (
                      <img
                        src={locProfile.photoUrl}
                        alt={locProfile.fullName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-9 h-9 text-[#A1A1AA]" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                      {locProfile.fullName}
                    </h2>
                    <p className="text-sm sm:text-base text-[#60A5FA] font-medium mt-1">
                      {locProfile.roleTitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#A1A1AA] mt-4">
                      {locProfile.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#60A5FA]" />
                          <span>{locProfile.location}</span>
                        </span>
                      )}
                      <span>
                        {t.experienceLabel}: {locProfile.experienceYears || '3+'} {t.yearsLabel}
                      </span>
                      {resume.phone && (
                        <span className="inline-flex items-center gap-1 text-white">
                          <Phone className="w-3 h-3 text-[#60A5FA]" />
                          <span>{resume.phone}</span>
                        </span>
                      )}
                      {resume.email && (
                        <span className="inline-flex items-center gap-1 text-white">
                          <Mail className="w-3 h-3 text-[#60A5FA]" />
                          <span>{resume.email}</span>
                        </span>
                      )}
                      {locProfile.telegram && (
                        <a
                          href={locProfile.telegram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white hover:text-[#60A5FA]"
                        >
                          <Send className="w-3 h-3" />
                          <span>Telegram</span>
                        </a>
                      )}
                      {locProfile.instagram && (
                        <a
                          href={locProfile.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-white hover:text-[#FB7185]"
                        >
                          <Instagram className="w-3 h-3" />
                          <span>Instagram</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Two-Column Body */}
                <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#E4E4E7]">
                  {/* Left Sidebar */}
                  <div className="md:col-span-4 p-7 space-y-7 bg-[#FAFAFA]">
                    <div>
                      <h3 className="text-xs font-bold tracking-wider uppercase text-[#2563EB] mb-2.5">
                        {t.summaryHeading}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed whitespace-pre-line">
                        {summaryText}
                      </p>
                    </div>

                    {resume.languagesSpoken.trim() && (
                      <div>
                        <h3 className="text-xs font-bold tracking-wider uppercase text-[#2563EB] mb-2">
                          {t.languagesHeading}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#111113] font-medium">
                          {resume.languagesSpoken}
                        </p>
                      </div>
                    )}

                    {resume.showSkills && locProfile.skills.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold tracking-wider uppercase text-[#2563EB] mb-2.5">
                          {t.skillsHeading}
                        </h3>
                        <ul className="space-y-1.5 text-xs font-mono text-[#111113]">
                          {locProfile.skills.map((skill, idx) => (
                            <li key={idx}>• {skill}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {resume.showServices && locProfile.services.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold tracking-wider uppercase text-[#2563EB] mb-2.5">
                          {t.servicesHeading}
                        </h3>
                        <ul className="space-y-2 text-xs text-[#3F3F46]">
                          {locProfile.services.map((srv) => {
                            const sTitle =
                              lang === 'ru'
                                ? srv.titleRu || srv.titleUz
                                : lang === 'en'
                                  ? srv.titleEn || srv.titleUz
                                  : srv.titleUz;
                            return (
                              <li key={srv.id} className="font-medium text-[#111113]">
                                {sTitle}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right Main Column */}
                  <div className="md:col-span-8 p-7 space-y-7">
                    {/* Work Experience */}
                    {resume.experiences.length > 0 && (
                      <div className="space-y-4">
                        <h3 className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#2563EB]">
                          <Briefcase className="w-3.5 h-3.5" />
                          <span>{t.workExpHeading}</span>
                        </h3>
                        <div className="divide-y divide-[#E4E4E7]">
                          {resume.experiences.map((exp) => (
                            <div key={exp.id} className="py-3.5 first:pt-0 last:pb-0">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-display text-base font-bold text-[#111113]">
                                  {exp.role || exp.company}
                                </p>
                                {exp.period && (
                                  <span className="text-xs font-mono text-[#71717A] tabular-nums">
                                    {exp.period}
                                  </span>
                                )}
                              </div>
                              {exp.role && exp.company && (
                                <p className="text-xs font-medium text-[#2563EB] mt-0.5">
                                  {exp.company}
                                </p>
                              )}
                              {exp.description && (
                                <p className="text-xs sm:text-sm text-[#52525B] mt-1.5 leading-relaxed whitespace-pre-line">
                                  {exp.description}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Education */}
                    {resume.education.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#2563EB]">
                          <GraduationCap className="w-3.5 h-3.5" />
                          <span>{t.educationHeading}</span>
                        </h3>
                        <div className="divide-y divide-[#E4E4E7]">
                          {resume.education.map((edu) => (
                            <div key={edu.id} className="py-3 first:pt-0 last:pb-0">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-display text-sm sm:text-base font-bold text-[#111113]">
                                  {edu.institution || edu.degree}
                                </p>
                                {edu.period && (
                                  <span className="text-xs font-mono text-[#71717A] tabular-nums">
                                    {edu.period}
                                  </span>
                                )}
                              </div>
                              {edu.institution && edu.degree && (
                                <p className="text-xs text-[#52525B] mt-0.5">{edu.degree}</p>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Strictly Selected Projects Only */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-bold tracking-wider uppercase text-[#2563EB]">
                        {t.projectsHeading}
                      </h3>

                      {selectedProjects.length === 0 ? (
                        <p className="text-xs sm:text-sm text-[#71717A] italic">
                          {t.noSelectedProjects}
                        </p>
                      ) : (
                        <div className="divide-y divide-[#E4E4E7]">
                          {selectedProjects.map((proj) => (
                            <div key={proj.id} className="py-4 first:pt-0 last:pb-0">
                              <div className="flex items-center justify-between gap-2 text-xs text-[#71717A] tabular-nums">
                                <span className="inline-flex items-center gap-1.5 font-medium text-[#111113]">
                                  {proj.type === 'bot' ? (
                                    <Bot className="w-3.5 h-3.5 text-[#2563EB]" />
                                  ) : (
                                    <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
                                  )}
                                  {proj.type === 'bot' ? t.botType : t.websiteType}
                                </span>
                                <span className="font-mono">{proj.year}</span>
                              </div>

                              <p className="font-display text-base font-bold text-[#111113] mt-1">
                                {proj.title}
                              </p>
                              <p className="text-xs sm:text-sm text-[#52525B] mt-1 leading-relaxed">
                                {proj.shortDescription}
                              </p>

                              {proj.techStack.length > 0 && (
                                <p className="text-[11px] font-mono text-[#2563EB] mt-2">
                                  {proj.techStack.join(' · ')}
                                </p>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
