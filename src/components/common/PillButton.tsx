import React from 'react';

interface PillButtonProps {
  label: string;
  href?: string;
  variant?: 'style-one' | 'style-two' | 'sand';
  type?: 'button' | 'submit';
  className?: string;
}

export const PillButton: React.FC<PillButtonProps> = ({
  label,
  href,
  variant = 'style-two',
  type = 'button',
  className = '',
}) => {
  const variantClass = {
    'style-one': 'foodily-btn-one shadow-[0_8px_22px_rgba(0,0,0,0.08)]',
    'style-two': 'foodily-btn-two',
    sand: 'foodily-btn-sand',
  }[variant];

  const baseClass = `group inline-flex items-center gap-4 pl-[7px] pr-8 py-[6px] rounded-full text-[15px] font-medium capitalize whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#de9190] focus-visible:ring-offset-2 active:scale-[0.98] cursor-pointer ${variantClass} ${className}`;

  const inner = (
    <>
      <span className="btn-circle-icon w-12 h-12 rounded-full shrink-0 block" aria-hidden="true" />
      <span className="tracking-[0.01em]">{label}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={(e) => {
          if (href === '#') e.preventDefault();
        }}
        className={baseClass}
        aria-label={label}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} className={baseClass} aria-label={label}>
      {inner}
    </button>
  );
};
