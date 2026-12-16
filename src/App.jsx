/**
 * Copyright (c) 2024-present mrofisr
 * 
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// src/App.jsx
import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import MainContent from '@/pages/MainContent';
import LandingPage from '@/pages/LandingPage';
import InstallPrompt from '@/components/InstallPrompt';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import config from '@/config/config';
import { Routes, Route } from 'react-router-dom';
import GenerateInvitation from '@/pages/GenerateInvitation';
import { LanguageProvider, LanguageToggle } from '@/components/LanguageContext';

/**
 * App component serves as the root of the application.
 *
 * It manages the state to determine whether the invitation content should be shown.
 * Initially, the invitation is closed and the LandingPage component is rendered.
 * Once triggered, the Layout component containing MainContent is displayed.
 *
 * This component also uses HelmetProvider and Helmet to set up various meta tags:
 *   - Primary meta tags: title and description.
 *   - Open Graph tags for Facebook.
 *   - Twitter meta tags for summary and large image preview.
 *   - Favicon link and additional meta tags for responsive design and theme color.
 *
 * @component
 * @example
 * // Renders the App component
 * <App />
 */
function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isInstallPromptOpen, setIsInstallPromptOpen] = useState(false);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [isIosDevice, setIsIosDevice] = useState(false);
  const [isShortcutAdded, setIsShortcutAdded] = useState(
    () => window.localStorage.getItem('wedding-shortcut-added') === 'true'
  );

  const markShortcutAdded = useCallback(() => {
    window.localStorage.setItem('wedding-shortcut-added', 'true');
    window.localStorage.removeItem('wedding-shortcut-dismissed');
    setIsShortcutAdded(true);
    setIsInstallPromptOpen(false);
  }, []);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const isIos = /iPhone|iPad|iPod/i.test(userAgent) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    const isMobile = window.navigator.userAgentData
      ? window.navigator.userAgentData.mobile
      : /Android|iPhone|iPad|iPod/i.test(userAgent) ||
        (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    const isStandalone = window.navigator.standalone === true ||
      window.matchMedia('(display-mode: standalone)').matches;

    setIsIosDevice(isIos);
    if (isStandalone) {
      markShortcutAdded();
    } else if (
      isMobile &&
      window.localStorage.getItem('wedding-shortcut-added') !== 'true' &&
      window.localStorage.getItem('wedding-shortcut-dismissed') !== 'true'
    ) {
      setIsInstallPromptOpen(true);
    }

    const handleBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setDeferredInstallPrompt(event);
    };
    const handleAppInstalled = () => markShortcutAdded();

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [markShortcutAdded]);

  const saveShortcut = async () => {
    if (!deferredInstallPrompt) return;

    await deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    setDeferredInstallPrompt(null);
    if (outcome === 'accepted') markShortcutAdded();
  };

  const dismissInstallPrompt = () => {
    window.localStorage.setItem('wedding-shortcut-dismissed', 'true');
    setIsInstallPromptOpen(false);
  };

  return (
    <LanguageProvider>
      <HelmetProvider>
        <LanguageToggle />
        <Helmet>
        {/* Primary Meta Tags */}
        <title>{config.data.title}</title>
        <meta name="title" content={config.data.title} />
        <meta name="description" content={config.data.description} />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:title" content={config.data.title} />
        <meta property="og:description" content={config.data.description} />
        <meta property="og:image" content={config.data.ogImage} />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content={window.location.href} />
        <meta property="twitter:title" content={config.data.title} />
        <meta property="twitter:description" content={config.data.description} />
        <meta property="twitter:image" content={config.data.ogImage} />

        {/* Favicon */}
        <link rel="icon" type="image/x-icon" href={config.data.favicon} />

        {/* Additional Meta Tags */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <meta name="theme-color" content="#687d4d" />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <meta name="apple-mobile-web-app-status-bar-style" content="default" />
          <meta name="apple-mobile-web-app-title" content="Nikkah Invitation" />
        </Helmet>
        <Routes>
          <Route path="/" element={
            <AnimatePresence mode='wait'>
              {!isInvitationOpen ? (
                <LandingPage onOpenInvitation={() => setIsInvitationOpen(true)} />
              ) : (
                <Layout
                  isShortcutAdded={isShortcutAdded}
                  onOpenInstallPrompt={() => setIsInstallPromptOpen(true)}
                >
                  <MainContent />
                </Layout>
              )}
            </AnimatePresence>
          } />
          <Route path="/generate" element={<GenerateInvitation />} />
        </Routes>
        <InstallPrompt
          isOpen={isInstallPromptOpen}
          canInstall={Boolean(deferredInstallPrompt)}
          isIosDevice={isIosDevice}
          onInstall={saveShortcut}
          onManualInstall={markShortcutAdded}
          onDismiss={dismissInstallPrompt}
        />
      </HelmetProvider>
    </LanguageProvider>
  );
}

export default App;