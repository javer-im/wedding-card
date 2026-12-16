import config from '@/config/config';
import { formatEventDate } from '@/lib/formatEventDate';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, Sparkles } from 'lucide-react';
import { useLanguage } from '@/components/LanguageContext';

const LandingPage = ({ onOpenInvitation }) => {
  const { isUrdu, t, language } = useLanguage();
  const locale = isUrdu ? 'ur-PK' : 'en-US';
  const shouldReduceMotion = useReducedMotion();
  const entranceVariants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: shouldReduceMotion ? 0 : 0.12,
        staggerChildren: shouldReduceMotion ? 0 : 0.14,
      },
    },
  };
  const itemVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };
  const nameVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.16,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -12 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: 'easeOut' }}
      className="relative min-h-screen overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#fbf9f2] via-[#f4f2e9] to-[#fbf9f2]" />
      <motion.div
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-100/40 blur-3xl"
      />
      <motion.div
        animate={shouldReduceMotion ? undefined : { scale: [1.05, 1, 1.05], opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-pink-100/50 blur-3xl"
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-8 py-16 sm:px-12">
        <motion.div
          variants={entranceVariants}
          initial="hidden"
          animate="visible"
          className={`w-full max-w-lg space-y-9 text-center sm:space-y-11 ${isUrdu ? 'font-urdu' : ''}`}
        >
          <motion.div variants={itemVariants} className="space-y-5">
            <p lang="ar" dir="rtl" className="pb-2 font-arabic text-3xl leading-[1.8] text-rose-700">
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            {/* <p className="text-[0.65rem] font-medium uppercase tracking-[0.24em] text-gray-500 sm:text-xs">
              {t('faithTagline')}
            </p> */}
            <div className="space-y-0 text-center ">
            <p className="text-[0.65rem] m-0 p-0 font-medium uppercase tracking-[0.24em] text-gray-500 sm:text-xs">
              {t('invitation').line1}
            </p>
            <p className="text-[0.65rem] m-0 p-0 font-bold uppercase tracking-[0.24em] text-gray-700 sm:text-xs">
              {t('invitation').line2}
            </p>
            <p className="text-[0.65rem] m-0 p-0 font-medium uppercase tracking-[0.24em] text-gray-500 sm:text-xs">
              {t('invitation').line3}
            </p>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 text-rose-500">
            <span className="h-px w-12 bg-rose-200" />
            <motion.span
              animate={shouldReduceMotion ? undefined : { rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <Sparkles className="h-4 w-4" />
            </motion.span>
            <span className="h-px w-12 bg-rose-200" />
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gray-500">
              {t('nikkahOf')}
            </p>
            <motion.h1
              variants={nameVariants}
              className={`space-y-1 text-[2.35rem] font-medium text-gray-800 ${isUrdu ? 'font-urdu' : 'font-display leading-[1.1]'}`}
            >
              <motion.span variants={itemVariants} className="block">{t('brideName')}</motion.span>
              <motion.span
                variants={itemVariants}
                className={`flex items-center justify-center gap-4 py-1 text-2xl font-normal sm:text-3xl ${isUrdu ? 'font-urdu text-rose-700' : 'font-display italic text-pink-600'}`}
              >
                <span className="h-px w-8 bg-pink-300 sm:w-12" />
                {t('and')}
                <span className="h-px w-8 bg-pink-300 sm:w-12" />
              </motion.span>
              <motion.span variants={itemVariants} className="block">{t('groomName')}</motion.span>
            </motion.h1>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mx-auto flex max-w-sm flex-col items-center gap-4 border-y border-rose-200/70 py-5 text-sm text-gray-700"
          >
            <div className="flex items-center gap-2.5">
              <Calendar className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <p>{formatEventDate(config.data.date, 'full', locale)}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-rose-600" aria-hidden="true" />
              <p>{t('eventTime')}</p>
            </div>
          </motion.div>

          <motion.button
            variants={itemVariants}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            onClick={onOpenInvitation}
            className="group relative w-full max-w-xs overflow-hidden rounded-xl bg-rose-600 px-8 py-3.5 font-medium text-white shadow-lg shadow-rose-900/10 transition-colors hover:bg-rose-700"
          >
            <span className="relative z-10 inline-flex items-center justify-center gap-3">
              <span>{t('openInvitation')}</span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { x: isUrdu ? [0, -4, 0] : [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                aria-hidden="true"
              >
                {isUrdu ? '←' : '→'}
              </motion.span>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LandingPage;
