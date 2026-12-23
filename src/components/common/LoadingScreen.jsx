
import { useEffect, useState } from 'react';

export function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(12);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const startTime = Date.now();

    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + 3, 90));
    }, 100);

    // Finish loading
    const finish = () => {
      if (cancelled) return;

      clearInterval(interval);
      setProgress(100);

      setTimeout(() => {
        if (cancelled) return;

        setFading(true);
        onFinish?.();
      }, 200);
    };

    // Wait until browser resources are loaded
    const handleLoad = () => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 800 - elapsed);

      setTimeout(finish, remaining);
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }

    // cleanup 
    return () => {
      cancelled = true;
      clearInterval(interval);
      window.removeEventListener('load', handleLoad);
    };
  }, [onFinish]);

  return (
    <div
      onTransitionEnd={() => {
        if (fading) setVisible(false);
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#beb996] px-6 transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Keep your existing logo, text and progress bar here */}
      <p>Loading {progress}%</p>

      <div className="w-full max-w-xs h-3 bg-white/25 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#91ad41] transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
