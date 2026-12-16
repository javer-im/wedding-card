import { Calendar, Clock, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import config from '@/config/config';
import { formatEventDate } from '@/lib/formatEventDate';
import { safeBase64 } from '@/lib/base64';
import { useLanguage } from '@/components/LanguageContext';

const DAY_IN_MS = 24 * 60 * 60 * 1000;
const HOUR_IN_MS = 60 * 60 * 1000;
const MINUTE_IN_MS = 60 * 1000;

const getCountdown = (targetDate, targetTime) => {
    const target = new Date(`${targetDate}T${targetTime}:00+05:00`);
    const difference = target.getTime() - Date.now();

    if (difference <= 0) return { phase: 'started' };
    if (difference >= DAY_IN_MS) {
        return { phase: 'days', days: Math.floor(difference / DAY_IN_MS) };
    }

    return {
        phase: 'hours',
        hours: Math.floor(difference / HOUR_IN_MS),
        minutes: Math.floor((difference % HOUR_IN_MS) / MINUTE_IN_MS),
    };
};

const CountdownTimer = ({ targetDate, targetTime }) => {
    const [countdown, setCountdown] = useState(() => getCountdown(targetDate, targetTime));
    const { isUrdu, t } = useLanguage();

    useEffect(() => {
        const updateCountdown = () => setCountdown(getCountdown(targetDate, targetTime));
        updateCountdown();
        const interval = setInterval(updateCountdown, 1000);
        return () => clearInterval(interval);
    }, [targetDate, targetTime]);

    return (
        <div className="mx-auto w-full max-w-sm pt-2" aria-live="polite">
            <p className={`mb-4 text-[0.65rem] font-medium uppercase text-gray-500 ${isUrdu ? 'font-urdu text-base tracking-normal' : 'tracking-[0.28em]'}`}>
                {t('untilNikkah')}
            </p>
            <div className="flex min-h-24 items-center justify-center border-y border-rose-200/80 py-5">
                <AnimatePresence mode="wait" initial={false}>
                    {countdown.phase === 'days' && (
                        <motion.div
                            key={`days-${countdown.days}`}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="flex items-baseline gap-3"
                        >
                            <span className="font-display text-6xl leading-none text-rose-700">
                                {countdown.days}
                            </span>
                            <span className={isUrdu ? 'font-urdu text-lg text-gray-600' : 'font-display text-2xl italic text-gray-600'}>
                                {countdown.days === 1 ? t('dayLeft') : t('daysLeft')}
                            </span>
                        </motion.div>
                    )}
                    {countdown.phase === 'hours' && (
                        <motion.div
                            key="hours-and-minutes"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="flex items-center justify-center gap-8"
                        >
                            <div className="flex items-baseline gap-2">
                                <span className="font-display text-5xl leading-none text-rose-700">
                                    {String(countdown.hours).padStart(2, '0')}
                                </span>
                                <span className={isUrdu ? 'font-urdu text-base text-gray-500' : 'text-xs uppercase tracking-[0.15em] text-gray-500'}>{t('hours')}</span>
                            </div>
                            <Sparkles className="h-4 w-4 text-pink-500" aria-hidden="true" />
                            <div className="flex items-baseline gap-2">
                                <span className="font-display text-5xl leading-none text-rose-700">
                                    {String(countdown.minutes).padStart(2, '0')}
                                </span>
                                <span className={isUrdu ? 'font-urdu text-base text-gray-500' : 'text-xs uppercase tracking-[0.15em] text-gray-500'}>{t('minutes')}</span>
                            </div>
                        </motion.div>
                    )}
                    {countdown.phase === 'started' && (
                        <motion.p
                            key="started"
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className={isUrdu ? 'font-urdu text-xl text-rose-700' : 'font-display text-2xl italic text-rose-700'}
                        >
                            {t('celebrationBegins')}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default function Hero() {
    const [guestName, setGuestName] = useState('');
    const { isUrdu, t } = useLanguage();
    const locale = isUrdu ? 'ur-PK' : 'en-US';

    useEffect(() => {
        const guestParam = new URLSearchParams(window.location.search).get('guest');

        if (guestParam) {
            try {
                setGuestName(safeBase64.decode(guestParam));
            } catch (error) {
                console.error('Error decoding guest name:', error);
                setGuestName('');
            }
        }
    }, []);

    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100svh-5rem)] items-center justify-center px-8 py-16 text-center sm:px-12 sm:py-20"
        >
            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className={`mx-auto w-full max-w-xl space-y-9 ${isUrdu ? 'font-urdu' : ''}`}
            >
                <div className="space-y-5">
                    <p lang="ar" dir="rtl" className="pb-2 font-arabic text-3xl leading-[1.8] text-rose-700">
                        بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                    </p>
                    {/* <p className="text-xs leading-relaxed text-gray-500 sm:text-sm">
                        {t('bismillahTranslation')}
                    </p> */}
                    <div className="space-y-1 text-center ">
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
                </div>

                <div className="space-y-5">
                    <p className="text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gray-500">
                        {t('families')}
                    </p>
                    <h1 className="space-y-1 font-display text-[2.35rem] font-medium leading-[1.1] text-gray-800">
                        <span className="block">{config.data.brideName}</span>
                        <span className={`flex items-center justify-center gap-4 py-1 text-2xl font-normal italic text-pink-600 sm:text-3xl ${isUrdu ? 'font-urdu' : ''}`}>
                            <span className="h-px w-8 bg-pink-300 sm:w-12" />
                            {t('and')}
                            <span className="h-px w-8 bg-pink-300 sm:w-12" />
                        </span>
                        <span className="block">{config.data.groomName}</span>
                    </h1>
                    <p className={`text-sm text-gray-600 sm:text-base ${isUrdu ? 'font-urdu' : 'font-serif italic'}`}>
                        {t('inviteToNikkah')}
                    </p>
                </div>

                <CountdownTimer
                    targetDate={config.data.date}
                    targetTime={config.data.agenda[0].startTime}
                />

                <div className="mx-auto flex max-w-sm flex-col items-center gap-4 border-y border-rose-200/70 py-5 text-sm text-gray-700">
                    <div className="flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 text-rose-600" aria-hidden="true" />
                        <span>{formatEventDate(config.data.date, 'full', locale)}</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 text-rose-600" aria-hidden="true" />
                        <span>{t('eventTime')}</span>
                    </div>
                </div>

                <div className="space-y-1 pt-1">
                    <p className={`text-xs uppercase text-gray-500 ${isUrdu ? 'font-urdu text-sm tracking-normal' : 'tracking-[0.2em]'}`}>
                        {t('honorPresence')}
                    </p>
                    <p className={isUrdu && !guestName ? 'font-urdu text-xl text-rose-700' : 'font-display text-xl italic text-rose-700'}>
                        {guestName || t('dearGuest')}
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
