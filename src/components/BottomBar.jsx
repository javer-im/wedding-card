// src/components/bottom-bar/BottomBar.jsx
import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import {
  Home,
  CalendarHeart,
  MapPin,
  Gift,
  MessageCircleHeart,
  Smartphone
} from 'lucide-react';
import { cn } from "@/lib/utils";
import { SHOW_GIFTS_SECTION, SHOW_WISHES_GUESTBOOK } from '@/config/config';
import { useLanguage } from '@/components/LanguageContext';

const menuItems = [
  { icon: Home, label: 'Home', translationKey: 'navHome', href: '#home' },
  { icon: CalendarHeart, label: 'Events', translationKey: 'navEvents', href: '#event' },
  { icon: MapPin, label: 'Venue', translationKey: 'navVenue', href: '#location' },
  { icon: Gift, label: 'Gifts', translationKey: 'navGifts', href: '#gifts' },
  { icon: MessageCircleHeart, label: 'Wishes', translationKey: 'navWishes', href: '#wishes' },
];
const visibleMenuItems = menuItems.filter((item) =>
  (SHOW_GIFTS_SECTION || item.label !== 'Gifts') &&
  (SHOW_WISHES_GUESTBOOK || item.label !== 'Wishes')
);

/**
 * BottomBar is a React functional component that renders a fixed bottom navigation bar.
 *
 * This component uses Framer Motion to animate its entrance, providing smooth transitions
 * for opacity and vertical movement. It displays a navigational menu with items that change
 * appearance based on the active state. The component maps through a list of menu items, each
 * containing an icon and a label, and applies interactive animations such as hover and tap
 * effects. The active menu item is highlighted by updating text color and background styles.
 *
 * @component
 * @example
 * // Basic usage:
 * <BottomBar />
 *
 * @returns {JSX.Element} A JSX element containing the animated bottom navigation bar.
 */
const BottomBar = ({ isShortcutAdded, onOpenInstallPrompt }) => {
  const [active, setActive] = React.useState('home');
  const { isUrdu, t } = useLanguage();

  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const currentSection = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (currentSection) {
        const item = visibleMenuItems.find((menuItem) => menuItem.href === `#${currentSection.target.id}`);
        if (item) setActive(item.label.toLowerCase());
      }
    }, {
      rootMargin: '-20% 0px -60% 0px',
      threshold: [0, 0.2, 0.5],
    });

    visibleMenuItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className="fixed inset-x-0 bottom-0 z-50 w-full"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
    >
      <div className="mx-auto w-full max-w-[430px] border-t border-[#d9d3c3] bg-[#fbf9f2]/95 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+0.5rem)] shadow-[0_-8px_24px_rgb(38,48,31,0.08)] backdrop-blur-md">
        <nav className="flex items-center justify-around">
          {visibleMenuItems.map((item) => (
            <motion.a
              key={item.label}
              href={item.href}
              aria-current={active === item.label.toLowerCase() ? 'page' : undefined}
              className={cn(
                "relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl px-1 py-2 transition-colors duration-300",
                active === item.label.toLowerCase()
                  ? "text-primary"
                  : "text-gray-600"
              )}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActive(item.label.toLowerCase())}
            >
              {active === item.label.toLowerCase() && (
                <motion.span
                  layoutId="active-nav-background"
                  className="absolute inset-0 rounded-xl bg-rose-50"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
              <item.icon
                className={cn(
                  "relative z-10 mb-0.5 h-[18px] w-[18px] transition-colors duration-300 sm:mb-1 sm:h-5 sm:w-5",
                  active === item.label.toLowerCase()
                    ? "stroke-rose-500"
                    : "stroke-gray-600"
                )}
              />
              <span className={cn(
                "relative z-10 line-clamp-1 text-[10px] font-medium transition-all duration-300 sm:text-xs",
                isUrdu && "font-urdu text-xs",
                active === item.label.toLowerCase()
                  ? "scale-105 text-rose-500"
                  : "scale-100"
              )}>
                {t(item.translationKey)}
              </span>
            </motion.a>
          ))}
          {!isShortcutAdded && (
            <motion.button
              key="save-shortcut"
              type="button"
              onClick={onOpenInstallPrompt}
              aria-label={t('saveShortcut')}
              className="relative flex min-w-0 flex-1 flex-col items-center justify-center rounded-xl px-1 py-2 text-gray-600 transition-colors duration-300 hover:text-primary"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Smartphone className="relative z-10 mb-0.5 h-[18px] w-[18px] sm:mb-1 sm:h-5 sm:w-5" />
              <span className={cn(
                "relative z-10 line-clamp-1 text-[10px] font-medium sm:text-xs",
                isUrdu && "font-urdu text-xs"
              )}>
                {t('saveShortcut')}
              </span>
            </motion.button>
          )}
        </nav>
      </div>
    </motion.div>
  );
};

BottomBar.propTypes = {
  isShortcutAdded: PropTypes.bool.isRequired,
  onOpenInstallPrompt: PropTypes.func.isRequired,
};

export default BottomBar;