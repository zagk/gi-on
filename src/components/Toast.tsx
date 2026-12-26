import { AnimatePresence, motion } from 'motion/react';
import { Info } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.97 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-x-4 bottom-5 z-[70] mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center gap-2.5 rounded-2xl border border-white/15 px-4 py-3 text-sm text-white shadow-2xl backdrop-blur-xl sm:bottom-7"
          style={{ backgroundColor: 'rgba(15, 24, 50, 0.95)' }}
          role="status"
          aria-live="polite"
        >
          <Info className="size-4 shrink-0 text-sky-300" />
          <span className="leading-snug">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
