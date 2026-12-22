import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { isValidEmail } from '../../utils/catalog';

export const DealBannerSection: React.FC = () => {
  const [dealEmail, setDealEmail] = useState('');
  const [dealStatus, setDealStatus] = useState<{
    type: 'idle' | 'error' | 'ok';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleDealSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(dealEmail)) {
      setDealStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setDealStatus({ type: 'ok', message: 'You are on the list for 30% weekly deals.' });
    setDealEmail('');
  };

  return (
    <section
      className="relative w-full py-28 sm:py-32 bg-cover bg-center bg-fixed overflow-hidden bg-[#efe4e6]"
      style={{ backgroundImage: 'url("/src/assets/images/background/2.jpg")' }}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[164px] bg-repeat-x bg-top pointer-events-none select-none z-10 -translate-y-[1px]"
        style={{ backgroundImage: 'url("/src/assets/images/background/pattern-1.png")' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full h-[164px] bg-repeat-x bg-bottom pointer-events-none select-none z-10 translate-y-[1px]"
        style={{ backgroundImage: 'url("/src/assets/images/background/pattern-2.png")' }}
      />

      <div className="relative z-20 max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="w-full max-w-[670px] aspect-square rounded-full deals-disc relative flex flex-col items-center justify-center text-center px-8 sm:px-16">
          <div className="font-script text-[24px] sm:text-[26px] text-white leading-none tracking-[2px]">
            30% Off For Juice
          </div>
          <h2 className="mt-2.5 text-[30px] sm:text-[42px] font-semibold text-white leading-[1.2]">
            Big Deals of the Week
          </h2>
          <p className="mt-3 text-[13.5px] sm:text-[15px] leading-[1.7] text-white/95 max-w-[460px]">
            Join our fresh list for weekly seasonal bundles, morning cold-press specials, and member savings.
          </p>
          <p className="mt-6 text-[15px] sm:text-[16px] font-bold text-white tracking-[0.04em]">
            To Get New Of Our Deals
          </p>

          <form onSubmit={handleDealSubmit} noValidate className="mt-5 w-full max-w-[320px]">
            <div className="relative flex items-center">
              <input
                type="email"
                value={dealEmail}
                onChange={(e) => {
                  setDealEmail(e.target.value);
                  if (dealStatus.type !== 'idle') setDealStatus({ type: 'idle', message: '' });
                }}
                placeholder="type your email"
                aria-label="Email address for weekly deals"
                className="w-full h-[60px] pl-7 pr-16 rounded-full bg-transparent border border-white/70 text-[14px] tracking-[0.5px] text-white placeholder:text-white/70 focus:outline-none focus:border-[#de9190] transition-colors"
              />
              <button
                type="submit"
                aria-label="Subscribe for weekly deals"
                className="absolute right-[6px] top-[6px] w-12 h-12 rounded-full bg-[#f2f2f2] text-[#beb996] flex items-center justify-center hover:bg-[#27272f] hover:text-white transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            {dealStatus.type !== 'idle' && (
              <p
                role="status"
                className={`mt-2.5 text-[12px] font-medium ${dealStatus.type === 'error' ? 'text-[#ffe6e6]' : 'text-white'}`}
              >
                {dealStatus.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
