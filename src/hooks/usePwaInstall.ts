import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

function detectStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const standalone = window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standalone || iosStandalone;
}

function detectIos(): boolean {
  if (typeof navigator === 'undefined') return false;
  return /iphone|ipad|ipod/i.test(navigator.userAgent);
}

/**
 * Instalación de la PWA: captura `beforeinstallprompt`, detecta si ya está
 * instalada y ofrece instrucciones manuales en iOS Safari.
 */
export function usePwaInstall() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => detectStandalone());
  const [showIosHint, setShowIosHint] = useState(false);
  const isIos = detectIos();

  useEffect(() => {
    function onBeforeInstall(event: Event) {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    }
    function onInstalled() {
      setDeferred(null);
      setIsInstalled(true);
    }

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (deferred) {
      await deferred.prompt();
      try {
        const choice = await deferred.userChoice;
        if (choice.outcome === 'accepted') setIsInstalled(true);
      } catch {
        // El navegador canceló el diálogo: no pasa nada.
      }
      setDeferred(null);
      return;
    }
    if (isIos) setShowIosHint(true);
  }, [deferred, isIos]);

  /** Ofrece instalar si el navegador lo permite o si es iOS Safari. */
  const canInstall = !isInstalled && (deferred !== null || isIos);

  return {
    canInstall,
    isInstalled,
    isIos,
    promptInstall,
    showIosHint,
    closeIosHint: () => setShowIosHint(false),
  };
}
