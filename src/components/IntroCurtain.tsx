import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface IntroCurtainProps {
  brandName: string;
  subtitle: string;
  enabled: boolean;
}

export function IntroCurtain({ brandName, subtitle, enabled }: IntroCurtainProps) {
  const [visible, setVisible] = useState(enabled);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delay = reduced ? 200 : 1050;
    const timer = window.setTimeout(() => setVisible(false), delay);
    return () => window.clearTimeout(timer);
  }, [enabled]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-curtain"
          initial={{ y: 0, opacity: 1 }}
          exit={{ y: '-100%', opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#09090B] text-white flex flex-col items-center justify-center px-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-md"
          >
            <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
              {brandName || 'Sirojbek'}
            </p>
            <p className="text-sm text-[#A1A1AA] mt-2.5">{subtitle}</p>
            <div className="w-44 h-0.5 bg-[#27272A] rounded-full overflow-hidden mx-auto mt-6">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="h-full bg-[#3B82F6]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
