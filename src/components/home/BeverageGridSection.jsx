import { BEVERAGE_CATEGORIES } from '../../data/foodilyData';
import { PillButton } from '../common/PillButton';
import { SectionTitle } from '../common/SectionTitle';

export function BeverageGridSection() {
  return (
    <section id="menu" className="relative bg-white pt-16 pb-24 lg:pb-32 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 top-20 w-[224px] h-[270px] bg-no-repeat pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/resource/beverage.png")' }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionTitle subtitle="Best for You" title="Our Beverage" centered />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-9">
          {BEVERAGE_CATEGORIES.map((category) => (
            <div key={category.id} className="group text-center">
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="block beverage-card-img-wrap aspect-[270/320] w-full"
              >
                <img
                  src={category.image}
                  alt={category.title}
                  className="beverage-card-img w-full h-full object-cover"
                />
              </a>
              <div className="pt-5">
                <h3 className="text-[17px] font-semibold text-[#27272f]">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-[#de9190] transition-colors"
                  >
                    {category.title}
                  </a>
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5e5e5e] tabular-nums">
                  {category.count} products
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <PillButton label="View All Products" variant="style-two" href="#" />
        </div>
      </div>
    </section>
  );
}

