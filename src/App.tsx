import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { BlessingsKeepsake } from './components/BlessingsKeepsake';
import { HafezPavilion } from './components/HafezPavilion';
import { HeroPostcard } from './components/HeroPostcard';
import { SealedCurtain } from './components/SealedCurtain';
import { YaldaTraditions } from './components/YaldaTraditions';
import { SoundOffIcon, SoundOnIcon } from './components/YaldaIcons';
import { YALDA_CONFIG, type YaldaBlessing } from './config/yaldaConfig';
import { playGentleChime, yaldaMusic } from './utils/audioChime';

function readAutostartParam(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [isOpened, setIsOpened] = useState<boolean>(readAutostartParam);
  const [isUnsealing, setIsUnsealing] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [discoveredBlessings, setDiscoveredBlessings] = useState<string[]>([]);
  const [activeBlessingId, setActiveBlessingId] = useState<YaldaBlessing['id'] | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.body.dataset.state = isOpened ? 'opened' : 'sealed';
  }, [isOpened]);

  useEffect(() => {
    return () => {
      yaldaMusic.stop();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const maybePlayChime = useCallback(
    (variant: 'unseal' | 'reveal' | 'blessing') => {
      if (soundEnabled) {
        playGentleChime(variant);
      }
    },
    [soundEnabled]
  );

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        yaldaMusic.start();
        showToast('موسیقی آرام یلدا فعال شد');
      } else {
        yaldaMusic.stop();
        showToast('موسیقی یلدا متوقف شد');
      }
      return next;
    });
  }, [showToast]);

  const handleOpenPostcard = useCallback(() => {
    setIsUnsealing(true);
    if (soundEnabled) {
      playGentleChime('unseal');
    }
    window.setTimeout(() => {
      setIsOpened(true);
      setIsUnsealing(false);
    }, 580);
  }, [soundEnabled]);

  const handleJumpToFal = useCallback(() => {
    const el = document.getElementById('hafez');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCopyText = useCallback(
    async (text: string, successMessage: string) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          document.execCommand('copy');
          document.body.removeChild(textarea);
        }
        showToast(successMessage);
      } catch {
        showToast('کپی خودکار در دسترس نیست؛ لطفاً متن را دستی انتخاب کنید');
      }
    },
    [showToast]
  );

  const handleShareLink = useCallback(async () => {
    await handleCopyText(YALDA_CONFIG.LIVE_SITE_URL, 'پیوند صفحه یلدا با موفقیت کپی شد');
  }, [handleCopyText]);

  const handleSelectBlessing = useCallback(
    (id: YaldaBlessing['id']) => {
      setActiveBlessingId(id);
      setDiscoveredBlessings((prev) => (prev.includes(id) ? prev : [...prev, id]));
      maybePlayChime('blessing');
    },
    [maybePlayChime]
  );

  return (
    <div className="relative min-h-screen w-full text-amber-50">
      {/* Stage 0: Ambient backdrop, particles canvas & tactile grain */}
      <div className="ambient-bg" aria-hidden="true" />
      <AmbientCanvas />
      <div className="grain-overlay" aria-hidden="true" />

      {/* Stage 1: Sealed Invitation Curtain */}
      {!isOpened && (
        <SealedCurtain
          onOpen={handleOpenPostcard}
          isUnsealing={isUnsealing}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      {/* Main Yalda Journey */}
      {isOpened && (
        <div className="animate-stage-enter relative z-10 flex min-h-screen flex-col">
          {/* Minimalist 3-zone top navigation bar */}
          <header className="sticky top-0 z-20 border-b border-amber-200/14 bg-[#12040a]/92 backdrop-blur-xl">
            <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-6 px-4 sm:px-6 md:h-16 md:px-8">
              <a
                href="#message"
                className="font-poetry text-2xl font-bold text-gold-gradient whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75"
              >
                شب یلدا
              </a>

              <nav
                aria-label="بخش‌های کارت پستال"
                className="hidden items-center gap-6 text-sm text-amber-100/80 sm:flex"
              >
                <a
                  href="#message"
                  className="transition-colors duration-200 hover:text-amber-200 whitespace-nowrap shrink-0"
                >
                  پیام یلدا
                </a>
                <a
                  href="#hafez"
                  className="transition-colors duration-200 hover:text-amber-200 whitespace-nowrap shrink-0"
                >
                  فال حافظ
                </a>
                <a
                  href="#culture"
                  className="transition-colors duration-200 hover:text-amber-200 whitespace-nowrap shrink-0"
                >
                  آیین‌های چله
                </a>
                <a
                  href="#blessings"
                  className="transition-colors duration-200 hover:text-amber-200 whitespace-nowrap shrink-0"
                >
                  آرزوها
                </a>
              </nav>

              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? 'قطع موسیقی آرام یلدا' : 'پخش موسیقی آرام یلدا'}
                aria-pressed={soundEnabled}
                className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/75 whitespace-nowrap shrink-0 cursor-pointer ${
                  soundEnabled
                    ? 'border-amber-200/55 bg-rose-900/40 text-amber-100'
                    : 'border-amber-200/22 bg-white/[0.04] text-amber-100/88 hover:border-amber-200/45 hover:bg-white/[0.08]'
                }`}
              >
                {soundEnabled ? (
                  <SoundOnIcon className="h-4 w-4 text-amber-200 shrink-0" />
                ) : (
                  <SoundOffIcon className="h-4 w-4 text-amber-100/75 shrink-0" />
                )}
                <span>{soundEnabled ? 'موسیقی روشن' : 'پخش موسیقی'}</span>
              </button>
            </div>
          </header>

          <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 md:px-8">
            <HeroPostcard onJumpToFal={handleJumpToFal} />
            <HafezPavilion
              onPlayChime={maybePlayChime}
              onCopyText={handleCopyText}
            />
            <YaldaTraditions />
            <BlessingsKeepsake
              discoveredIds={discoveredBlessings}
              activeId={activeBlessingId}
              onSelectBlessing={handleSelectBlessing}
              onShareLink={handleShareLink}
            />
          </main>
        </div>
      )}

      {/* Sleek toast notification (zero emojis) */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-6 left-1/2 z-50 rounded-xl border border-amber-200/35 bg-[#200610]/94 px-5 py-3 text-xs font-medium text-amber-50 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
