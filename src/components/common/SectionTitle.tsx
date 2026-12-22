import React from 'react';

interface SectionTitleProps {
  subtitle?: string;
  title: React.ReactNode;
  description?: string;
  centered?: boolean;
  light?: boolean;
  showSeparate?: boolean;
  className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  subtitle,
  title,
  description,
  centered = false,
  light = false,
  showSeparate = true,
  className = '',
}) => (
  <div className={`${centered ? 'text-center' : ''} ${className}`}>
    {subtitle && (
      <div
        className={`font-script text-[24px] tracking-[2px] capitalize leading-none ${
          light ? 'text-white' : 'text-[#beb996]'
        }`}
      >
        {subtitle}
      </div>
    )}
    <h2
      className={`mt-2 text-[28px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.28] tracking-[-0.01em] ${
        light ? 'text-white' : 'text-[#27272f]'
      }`}
    >
      {title}
    </h2>
    {showSeparate && (
      <div aria-hidden="true" className={`sec-separate mt-3 ${centered ? 'mx-auto' : ''}`} />
    )}
    {description && (
      <p
        className={`mt-5 text-[15px] leading-[1.75] ${
          light ? 'text-white/90' : 'text-[#5e5e5e]'
        } ${centered ? 'max-w-[580px] mx-auto' : ''}`}
      >
        {description}
      </p>
    )}
  </div>
);
