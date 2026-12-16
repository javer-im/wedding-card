import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Languages } from 'lucide-react';
import { motion } from 'framer-motion';
import { translations } from '@/lib/translations';

const LANGUAGE_STORAGE_KEY = 'wedding-invitation-language';
const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
    const [language, setLanguage] = useState(() => (
        window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ur' ? 'ur' : 'en'
    ));

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    }, [language]);

    const value = useMemo(() => ({
        language,
        isUrdu: language === 'ur',
        toggleLanguage: () => setLanguage((current) => current === 'en' ? 'ur' : 'en'),
        t: (key) => translations[language][key] || translations.en[key] || key,
    }), [language]);

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider.');
    }
    return context;
}

export function LanguageToggle() {
    const { language, toggleLanguage } = useLanguage();
    const isUrdu = language === 'ur';

    return (
        <motion.button
            type="button"
            onClick={toggleLanguage}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            aria-label={isUrdu ? 'Switch language to English' : 'زبان اردو میں تبدیل کریں'}
            className="fixed left-4 top-4 z-[70] inline-flex items-center gap-2 rounded-full border border-rose-200/80 bg-[#fbf9f2]/95 px-3.5 py-2 text-sm font-medium text-rose-800 shadow-lg shadow-rose-950/5 backdrop-blur-md"
        >
            <Languages className="h-4 w-4" aria-hidden="true" />
            <span className={isUrdu ? '' : 'font-arabic'}>{isUrdu ? 'English' : 'اردو'}</span>
        </motion.button>
    );
}
