import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../data/foodilyData';
import { wrapIndex } from '../../utils/catalog';
import { SectionTitle } from '../common/SectionTitle';

export const TestimonialSection: React.FC = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const current = TESTIMONIALS[testimonialIdx];

  return (
    <section className="relative bg-white py-24 lg:py-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-no-repeat bg-bottom pointer-events-none select-none opacity-80"
        style={{ backgroundImage: 'url("/src/assets/images/background/pattern-4.png")' }}
      />
      <img
        src="/src/assets/images/icons/icon-1.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute left-8 top-14 w-[200px] h-auto pointer-events-none select-none animate-mint-float opacity-85"
      />
      <img
        src="/src/assets/images/icons/icon-2.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute right-[15%] top-12 w-[110px] h-auto pointer-events-none select-none animate-float-bob-y opacity-85"
      />
      <img
        src="/src/assets/images/icons/icon-3.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute right-[5%] bottom-6 w-[170px] h-auto pointer-events-none select-none animate-mint-float opacity-85"
      />

      <div className="relative z-10 max-w-[820px] mx-auto px-5 sm:px-8 text-center">
        <SectionTitle subtitle="Testimonial" title="What People Say" centered />

        <div className="mt-10">
          <div className="w-[130px] h-[130px] rounded-full mx-auto p-2.5 bg-white shadow-[0_8px_20px_rgba(0,0,0,0.08)]">
            <img src={current.avatar} alt={current.name} className="w-full h-full rounded-full object-cover" />
          </div>

          <blockquote
            data-testid="testimonial-quote"
            className="mt-7 text-[14.5px] sm:text-[15.5px] leading-[1.9] text-[#5e5e5e] font-medium italic max-w-[660px] mx-auto"
          >
            “{current.quote}”
          </blockquote>

          <p className="mt-6 text-[14.5px]">
            <span className="font-semibold text-[#de9190]">{current.name}</span>
            <span className="mx-2 text-[#bbbbbb]">-</span>
            <span className="text-[#888888]">{current.role}</span>
          </p>

          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => wrapIndex(prev, -1, TESTIMONIALS.length))}
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 hover:border-[#de9190] hover:text-[#de9190] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialIdx(idx)}
                  aria-label={`Read testimonial from ${item.name}`}
                  className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                    idx === testimonialIdx ? 'bg-[#beb996]' : 'bg-[#cfd4cd] hover:bg-[#beb996]/70'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => wrapIndex(prev, 1, TESTIMONIALS.length))}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-500 hover:border-[#de9190] hover:text-[#de9190] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
