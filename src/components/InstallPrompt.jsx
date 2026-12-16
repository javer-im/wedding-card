import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarHeart, Share, Smartphone, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

export default function InstallPrompt({
  isOpen,
  canInstall,
  isIosDevice,
  onInstall,
  onManualInstall,
  onDismiss,
}) {
  const { isUrdu, t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const manualInstructions = isIosDevice
    ? t('installIOSInstructions')
    : isOpen && /Android/i.test(window.navigator.userAgent)
      ? t('installAndroidInstructions')
      : t('installOtherInstructions');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-y-auto bg-gradient-to-br from-[#f3f0e5] via-[#fbf9f2] to-[#e9e4d5] px-5 py-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-prompt-title"
          dir={isUrdu ? 'rtl' : 'ltr'}
        >
          <motion.div
            className={`relative w-full max-w-md overflow-hidden rounded-[2rem] border border-[#d9d3c3] bg-[#fbf9f2] px-7 py-9 text-center shadow-2xl sm:px-10 ${isUrdu ? 'font-urdu' : ''}`}
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#dce4d0]/70 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-48 w-48 rounded-full bg-[#eee1c5]/70 blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#c5d0b1] bg-white/80 text-[#52643c] shadow-sm">
                <CalendarHeart className="h-9 w-9" strokeWidth={1.5} aria-hidden="true" />
                <Sparkles className="absolute ml-14 mt-[-3.5rem] h-5 w-5 text-[#96733b]" aria-hidden="true" />
              </div>

              <p className="mb-3 text-xs font-medium uppercase tracking-[0.24em] text-[#687d4d]">
                {t('faithTagline')}
              </p>
              <h1
                id="install-prompt-title"
                className={`font-medium text-[#343f2b] ${isUrdu ? 'font-urdu text-3xl leading-relaxed' : 'font-display text-4xl leading-tight'}`}
              >
                {t('savePromptTitle')}
              </h1>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-gray-600">
                {canInstall ? t('installPromptDescription') : t('savePromptDescription')}
              </p>

              {canInstall ? (
                <motion.button
                  type="button"
                  onClick={onInstall}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#52643c] px-6 py-4 font-medium text-white shadow-lg shadow-[#343f2b]/15 transition-colors hover:bg-[#404e31]"
                >
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                  <span>{t('savePromptTitle')}</span>
                </motion.button>
              ) : (
                <>
                  <div className="mt-7 flex items-start gap-3 rounded-2xl border border-[#d9d3c3] bg-white/75 p-4 text-left">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f1f3eb] text-[#52643c]">
                      {isIosDevice ? (
                        <Share className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Smartphone className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <p className="text-sm leading-6 text-gray-700">{manualInstructions}</p>
                  </div>
                  <motion.button
                    type="button"
                    onClick={onManualInstall}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#52643c] px-6 py-4 font-medium text-white shadow-lg shadow-[#343f2b]/15 transition-colors hover:bg-[#404e31]"
                  >
                    <CalendarHeart className="h-5 w-5" aria-hidden="true" />
                    <span>{t('confirmShortcutAdded')}</span>
                  </motion.button>
                </>
              )}

              <button
                type="button"
                onClick={onDismiss}
                className="mt-4 rounded-lg px-4 py-2 text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-gray-800"
              >
                {t('dontShowAgain')}
              </button>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs tracking-wide text-[#687d4d]">
                <span className="h-px w-8 bg-[#c5d0b1]" />
                <span>Olive &amp; Oak</span>
                <span className="h-px w-8 bg-[#c5d0b1]" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

InstallPrompt.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  canInstall: PropTypes.bool.isRequired,
  isIosDevice: PropTypes.bool.isRequired,
  onInstall: PropTypes.func.isRequired,
  onManualInstall: PropTypes.func.isRequired,
  onDismiss: PropTypes.func.isRequired,
};
