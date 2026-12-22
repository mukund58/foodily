import { PillButton } from '../common/PillButton';
import { SectionTitle } from '../common/SectionTitle';

export function JuiceShowcaseSection() {
  return (
    <section id="about" className="relative bg-white pt-16 sm:pt-20 lg:pt-24 pb-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-x-0 top-44 z-0 text-center font-brush text-[320px] xl:text-[380px] leading-none text-[#fafafa] opacity-75 select-none pointer-events-none"
      >
        yummy
      </div>
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-0 -top-24 z-0 w-full h-[760px] bg-no-repeat bg-left-top pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/background/1.png")' }}
      />
      <div
        aria-hidden="true"
        className="hidden xl:block absolute right-0 top-10 z-0 w-[260px] h-[560px] bg-no-repeat bg-right bg-contain pointer-events-none select-none animate-float-up-down"
        style={{ backgroundImage: 'url("/src/assets/images/resource/juice-glass.png")' }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="lg:-ml-12">
            <img
              src="/src/assets/images/resource/juice.png"
              alt="Three glass milk bottles of fresh cranberry, orange, and mango juice with striped straws surrounded by fruit"
              className="w-full max-w-[740px] lg:max-w-none mx-auto h-auto object-contain select-none"
            />
          </div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <SectionTitle
            subtitle="Drink for Health"
            title={
              <>
                Fresh Fruit <span className="text-[#de9190]">Juices</span>
              </>
            }
            description="Every bottle is cold-pressed in small morning batches using peak-season citrus, ripe orchard berries, and golden tropical fruit with zero added syrups or preservatives. Crisp, vibrant, and naturally balanced from first sip to last."
          />
          <div className="mt-8">
            <PillButton label="Buy Now" variant="style-two" href="#" />
          </div>
        </div>
      </div>
    </section>
  );
}

