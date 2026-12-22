import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/foodilyData';
import { wrapIndex } from '../../utils/catalog';
import { PillButton } from '../common/PillButton';

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => wrapIndex(prev, 1, HERO_SLIDES.length));
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: slide.bgColor }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Smoothies Slider"
    >
      <div key={slide.id} className="relative pt-20 sm:pt-28 lg:pt-[150px] pb-0">
        <img
          src={slide.iconOne}
          alt=""
          aria-hidden="true"
          className="hidden sm:block absolute top-0 right-0 w-[220px] md:w-[270px] lg:w-[312px] h-auto pointer-events-none select-none z-10 hero-anim-layer-right animate-leaf-sway"
        />
        <img
          src={slide.iconTwo}
          alt=""
          aria-hidden="true"
          className="hidden 2xl:block absolute left-4 bottom-24 w-[180px] h-auto pointer-events-none select-none z-10 hero-anim-layer-left"
        />

        <div className="relative z-20 max-w-[1200px] w-full mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4">
            <div className="lg:col-span-6 lg:pb-36 lg:pl-12 xl:pl-16">
              <h1 className="font-brush font-normal text-white text-[54px] sm:text-[84px] lg:text-[112px] leading-[1.08] select-none hero-anim-h1">
                <span className="block">{slide.titleLine1}</span>
                <span className="block">{slide.titleLine2}</span>
              </h1>
              <p className="mt-5 text-[14px] leading-[1.7] text-white/95 max-w-[490px] hero-anim-text">
                {slide.description}
              </p>
              <div className="mt-8 hero-anim-btn">
                <PillButton label={slide.ctaLabel} variant="style-one" href="#" />
              </div>
              <div className="mt-10 lg:mt-16 hero-anim-icons">
                <img
                  src={slide.iconsStrip}
                  alt="Fresh seasonal fruit icons"
                  className="h-12 w-auto object-contain select-none"
                />
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <img
                src={slide.iconThree}
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute -top-12 right-0 w-[140px] md:w-[170px] h-auto pointer-events-none select-none hero-anim-layer-right"
              />
              <img
                src={slide.mainImage}
                alt={slide.mainAlt}
                className="w-full max-w-[660px] lg:max-w-none lg:w-[106%] h-auto object-contain select-none hero-anim-bottle lg:mb-6"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-30 max-w-[1200px] w-full mx-auto px-5 sm:px-8 pb-20 sm:pb-24 lg:pb-28 -mt-4 lg:-mt-16 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-6 mx-auto lg:mx-0 lg:ml-16 pointer-events-auto">
          {HERO_SLIDES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show slide 0${idx + 1}`}
                className={`font-script text-[20px] pb-1 border-b-2 transition-all cursor-pointer ${
                  active
                    ? 'text-[#27272f] lg:text-white border-[#27272f] lg:border-white opacity-100 scale-110'
                    : 'text-[#27272f]/45 lg:text-[#f6f0c8] border-transparent lg:opacity-45 hover:opacity-85'
                }`}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => wrapIndex(prev, -1, HERO_SLIDES.length))}
            aria-label="Previous hero slide"
            className="w-10 h-10 rounded-full border border-white/50 text-white bg-black/10 flex items-center justify-center hover:bg-white hover:text-[#27272f] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => wrapIndex(prev, 1, HERO_SLIDES.length))}
            aria-label="Next hero slide"
            className="w-10 h-10 rounded-full border border-white/50 text-white bg-black/10 flex items-center justify-center hover:bg-white hover:text-[#27272f] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 z-20 h-[90px] sm:h-[120px] lg:h-[164px] bg-repeat-x bg-bottom pointer-events-none select-none translate-y-[1px]"
        style={{ backgroundImage: 'url("/src/assets/images/main-slider/pattern-1.png")' }}
      />
    </section>
  );
}
