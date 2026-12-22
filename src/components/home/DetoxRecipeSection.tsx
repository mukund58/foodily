import React from 'react';
import { DETOX_INGREDIENTS, type DetoxIngredient } from '../../data/foodilyData';
import { SectionTitle } from '../common/SectionTitle';

const IngredientRow: React.FC<{ item: DetoxIngredient; indented: boolean }> = ({
  item,
  indented,
}) => {
  const isLeft = item.side === 'left';
  const paddingClass = isLeft
    ? `text-right pr-[120px] sm:pr-[126px] ${indented ? 'lg:pr-[165px]' : ''}`
    : `text-left pl-[120px] sm:pl-[126px] ${indented ? 'lg:pl-[165px]' : ''}`;
  const iconPosClass = isLeft
    ? indented
      ? 'right-0 lg:right-10'
      : 'right-0'
    : indented
    ? 'left-0 lg:left-10'
    : 'left-0';

  return (
    <div className={`w-full relative min-h-[100px] pt-2 group ${paddingClass}`}>
      <span
        className={`absolute top-0 ${iconPosClass} w-[96px] h-[96px] sm:w-[100px] sm:h-[100px] rounded-full bg-[#f67900] flex items-center justify-center transition-transform duration-200 group-hover:scale-105`}
      >
        <img src={item.iconImage} alt={item.name} className="w-[92px] h-[92px] object-contain" />
      </span>
      <h3 className="text-[17px] font-semibold text-[#27272f] group-hover:text-[#f67900] transition-colors">
        {item.name}
      </h3>
      <p className="mt-1.5 text-[13px] leading-[1.65] text-[#5e5e5e]">{item.summary}</p>
    </div>
  );
};

export const DetoxRecipeSection: React.FC = () => {
  const leftIngredients = DETOX_INGREDIENTS.filter((i) => i.side === 'left');
  const rightIngredients = DETOX_INGREDIENTS.filter((i) => i.side === 'right');

  return (
    <section className="relative bg-white pt-24 pb-16 lg:py-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 top-0 z-0 text-center font-brush text-[340px] xl:text-[420px] leading-none text-[#fafafa] opacity-60 select-none pointer-events-none"
      >
        yummy
      </div>
      <img
        src="/src/assets/images/icons/icon-1.png"
        alt=""
        aria-hidden="true"
        className="hidden lg:block absolute left-10 top-16 z-0 w-[220px] h-auto pointer-events-none select-none animate-mint-float"
        style={{ ['--mint-rot' as string]: '-6deg' }}
      />
      <img
        src="/src/assets/images/icons/icon-2.png"
        alt=""
        aria-hidden="true"
        className="hidden md:block absolute right-[16%] top-12 z-0 w-[110px] lg:w-[130px] h-auto pointer-events-none select-none animate-float-bob-y"
      />
      <img
        src="/src/assets/images/icons/icon-3.png"
        alt=""
        aria-hidden="true"
        className="hidden xl:block absolute right-[4%] bottom-0 z-0 w-[190px] h-auto pointer-events-none select-none animate-mint-float"
        style={{ ['--mint-rot' as string]: '10deg', animationDelay: '1.1s' }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionTitle subtitle="Best for You" title="Detox Smoothie Recipe" centered />

        <div className="relative mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[44%] z-0 w-[540px] h-[427px] bg-no-repeat bg-center pointer-events-none select-none"
            style={{ backgroundImage: 'url("/src/assets/images/icons/circles.png")' }}
          />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-start lg:items-center gap-y-12 md:gap-x-8 lg:gap-x-4">
            <div className="md:col-span-6 lg:col-span-5 order-1 lg:pt-20 lg:pr-6 space-y-14 lg:space-y-20">
              {leftIngredients.map((item, idx) => (
                <IngredientRow key={item.id} item={item} indented={idx === 1} />
              ))}
            </div>

            <div className="md:col-span-12 lg:col-span-2 order-3 lg:order-2 flex flex-col items-center relative pt-6 lg:pt-0">
              <div
                aria-hidden="true"
                className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[440px] sm:w-[540px] h-[380px] sm:h-[427px] bg-no-repeat bg-center bg-contain pointer-events-none select-none"
                style={{ backgroundImage: 'url("/src/assets/images/icons/circles.png")' }}
              />
              <img
                src="/src/assets/images/resource/recipe.png"
                alt="Cold-pressed orange detox smoothie glass bottle with Organics hang-tag"
                className="relative z-10 w-[195px] sm:w-[221px] lg:max-w-none lg:w-[221px] h-auto object-contain select-none"
              />
            </div>

            <div className="md:col-span-6 lg:col-span-5 order-2 lg:order-3 lg:pt-20 lg:pl-6 space-y-14 lg:space-y-20">
              {rightIngredients.map((item, idx) => (
                <IngredientRow key={item.id} item={item} indented={idx === 1} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
