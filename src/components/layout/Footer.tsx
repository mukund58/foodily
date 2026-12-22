import React, { useState } from 'react';
import { Mail, Phone } from 'lucide-react';
import { isValidEmail } from '../../utils/catalog';

const USEFUL_LINKS = ['Home', 'About us', 'Blogs', 'Terms Of Service', 'Privacy Policy'];
const SOCIAL_LINKS = ['Facebook', 'Twitter', 'Instagram', 'Dribbble'];

export const Footer: React.FC = () => {
  const [footerEmail, setFooterEmail] = useState('');
  const [footerStatus, setFooterStatus] = useState<{
    type: 'idle' | 'error' | 'ok';
    message: string;
  }>({ type: 'idle', message: '' });

  const handleFooterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(footerEmail)) {
      setFooterStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setFooterStatus({ type: 'ok', message: 'Subscribed to seasonal updates.' });
    setFooterEmail('');
  };

  return (
    <footer className="relative bg-[#050505] text-white overflow-hidden pb-11">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[165px] bg-no-repeat bg-top bg-cover pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/background/pattern-6.png")' }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute left-0 bottom-0 w-[379px] h-[265px] bg-no-repeat bg-left-bottom pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/resource/footer-pattern-1.png")' }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute right-0 bottom-0 w-[271px] h-[279px] bg-no-repeat bg-right-bottom pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/resource/footer-pattern-2.png")' }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 pt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <h6 className="relative text-[17px] font-semibold text-white pb-4 mb-7 capitalize after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[45px] after:bg-[#beb996]">
              Contact Us
            </h6>
            <p className="text-[13.5px] leading-[1.75] text-white/85 mb-4">
              6Fifth Avenue 5501, Broadway, New York Morris Street London 1234
            </p>
            <ul className="space-y-3 text-[13.5px] text-white/85">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#beb996] shrink-0" />
                <a href="mailto:hello@foodilybar.com" className="hover:text-[#de9190] transition-colors">
                  hello@foodilybar.com
                </a>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#beb996] shrink-0" />
                <a href="tel:+123456789000" className="hover:text-[#de9190] transition-colors">
                  (123) 4567 89000
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="relative text-[17px] font-semibold text-white pb-4 mb-7 capitalize after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[45px] after:bg-[#beb996]">
              Useful Links
            </h6>
            <ul className="space-y-2.5 text-[13.5px] text-white/80">
              {USEFUL_LINKS.map((label) => (
                <li key={label}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#de9190] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="relative text-[17px] font-semibold text-white pb-4 mb-7 capitalize after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[45px] after:bg-[#beb996]">
              Follow Us Now
            </h6>
            <ul className="space-y-2.5 text-[13.5px] text-white/80">
              {SOCIAL_LINKS.map((network) => (
                <li key={network}>
                  <a href="#" onClick={(e) => e.preventDefault()} className="hover:text-[#de9190] transition-colors capitalize">
                    {network}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="relative text-[17px] font-semibold text-white pb-4 mb-7 capitalize after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-[45px] after:bg-[#beb996]">
              Subscribe
            </h6>
            <form onSubmit={handleFooterSubmit} noValidate className="space-y-3">
              <input
                type="email"
                value={footerEmail}
                onChange={(e) => {
                  setFooterEmail(e.target.value);
                  if (footerStatus.type !== 'idle') setFooterStatus({ type: 'idle', message: '' });
                }}
                placeholder="Your Email"
                aria-label="Email address for newsletter"
                className="w-full h-11 px-4 bg-transparent border border-white/25 text-[13px] text-white placeholder:text-[#8c8c8c] focus:outline-none focus:border-[#dfdad0] transition-colors"
              />
              <button
                type="submit"
                className="w-full h-11 bg-[#dfdad0] hover:bg-[#ebe7df] text-[#1a1a1a] text-[13px] font-semibold transition-colors cursor-pointer"
              >
                Subscribe Now
              </button>
              {footerStatus.type !== 'idle' && (
                <p
                  role="status"
                  className={`text-[12px] ${footerStatus.type === 'error' ? 'text-[#f2a2a2]' : 'text-[#b7d689]'}`}
                >
                  {footerStatus.message}
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-center text-[12.5px] text-white/60">
          © 2026 Foodily All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};
