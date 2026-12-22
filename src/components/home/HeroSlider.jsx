import { HERO_SLIDE } from '../../data/foodilyData';
import { PillButton } from '../common/PillButton';

export function HeroSlider() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ backgroundColor: HERO_SLIDE.bgColor }}
      aria-label="Healthy Smoothie Hero"
    >
      <div className="relative pt-20 sm:pt-28 lg:pt-[150px] pb-24 sm:pb-28 lg:pb-32">
        <img
          src={HERO_SLIDE.iconOne}
          alt=""
          aria-hidden="true"
          className="hidden sm:block absolute top-0 right-0 w-[220px] md:w-[270px] lg:w-[312px] h-auto pointer-events-none select-none z-10 hero-anim-layer-right animate-leaf-sway"
        />
        <img
          src={HERO_SLIDE.iconTwo}
          alt=""
          aria-hidden="true"
          className="hidden 2xl:block absolute left-4 bottom-24 w-[180px] h-auto pointer-events-none select-none z-10 hero-anim-layer-left"
        />

        <div className="relative z-20 max-w-[1200px] w-full mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8 lg:gap-4">
            <div className="lg:col-span-6 lg:pb-16 lg:pl-12 xl:pl-16">
              <h1 className="font-brush font-normal text-white text-[54px] sm:text-[84px] lg:text-[112px] leading-[1.08] select-none hero-anim-h1">
                <span className="block">{HERO_SLIDE.titleLine1}</span>
                <span className="block">{HERO_SLIDE.titleLine2}</span>
              </h1>
              <p className="mt-5 text-[14px] leading-[1.7] text-white/95 max-w-[490px] hero-anim-text">
                {HERO_SLIDE.description}
              </p>
              <div className="mt-8 hero-anim-btn">
                <PillButton label={HERO_SLIDE.ctaLabel} variant="style-one" href="#" />
              </div>
              <div className="mt-10 lg:mt-14 hero-anim-icons">
                <img
                  src={HERO_SLIDE.iconsStrip}
                  alt="Fresh seasonal fruit icons"
                  className="h-12 w-auto object-contain select-none"
                />
              </div>
            </div>

            <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
              <img
                src={HERO_SLIDE.iconThree}
                alt=""
                aria-hidden="true"
                className="hidden sm:block absolute -top-12 right-0 w-[140px] md:w-[170px] h-auto pointer-events-none select-none hero-anim-layer-right"
              />
              <img
                src={HERO_SLIDE.mainImage}
                alt={HERO_SLIDE.mainAlt}
                className="w-full max-w-[660px] lg:max-w-none lg:w-[106%] h-auto object-contain select-none hero-anim-bottle"
              />
            </div>
          </div>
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

