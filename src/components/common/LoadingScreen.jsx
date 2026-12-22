import { useEffect, useState } from 'react';

export function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(12);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let active = true;
    let finishTimer;
    let unmountTimer;

    const progressTimer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) return prev;
        const step = prev < 50 ? 9 : prev < 75 ? 5 : 2;
        return Math.min(88, prev + step);
      });
    }, 90);

    const finishLoading = () => {
      if (!active) return;
      window.clearInterval(progressTimer);
      setProgress(100);
      finishTimer = window.setTimeout(() => {
        if (!active) return;
        setFading(true);
        if (onFinish) onFinish();
        unmountTimer = window.setTimeout(() => {
          if (active) setVisible(false);
        }, 450);
      }, 240);
    };

    const waitForReady = async () => {
      const loadPromise =
        document.readyState === 'complete'
          ? Promise.resolve()
          : new Promise((resolve) => {
              window.addEventListener('load', resolve, { once: true });
            });
      const fontsPromise = document.fonts ? document.fonts.ready : Promise.resolve();
      const minDisplayPromise = new Promise((resolve) => {
        window.setTimeout(resolve, 650);
      });
      const maxTimeoutPromise = new Promise((resolve) => {
        window.setTimeout(resolve, 1800);
      });

      await Promise.race([
        Promise.all([loadPromise, fontsPromise, minDisplayPromise]),
        maxTimeoutPromise,
      ]);
      finishLoading();
    };

    waitForReady();

    return () => {
      active = false;
      window.clearInterval(progressTimer);
      window.clearTimeout(finishTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [onFinish]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Foodily"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#beb996] px-6 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.16) 0%, rgba(190, 185, 150, 0) 62%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center w-full max-w-[320px]">
        <img
          src="/src/assets/images/logo.png"
          alt="Foodily"
          className="h-14 sm:h-16 w-auto object-contain select-none animate-float-bob-y"
        />

        <p className="mt-4 font-script text-[24px] tracking-[1.5px] text-white/95 leading-none">
          Fresh &amp; Organic
        </p>

        <div className="mt-6 w-full h-3 rounded-full bg-white/25 p-[2px] border border-white/40 overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full transition-[width] duration-200 ease-out"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #de9190 0%, #e6a4a4 55%, #91ad41 100%)',
            }}
          />
        </div>

        <p className="mt-3 text-[12px] font-medium tracking-[0.12em] uppercase text-white/90 tabular-nums">
          Loading {progress}%
        </p>
      </div>
    </div>
  );
}
