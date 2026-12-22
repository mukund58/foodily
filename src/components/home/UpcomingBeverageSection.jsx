import { PillButton } from '../common/PillButton';
import { SectionTitle } from '../common/SectionTitle';

export function UpcomingBeverageSection() {
  return (
    <section className="relative w-full bg-[#f7eee2] overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
        <div className="relative flex items-center lg:justify-end py-20 lg:py-28 px-5 sm:px-8 lg:pr-24">
          <div
            aria-hidden="true"
            className="hidden sm:block absolute right-0 bottom-0 lg:right-auto lg:left-0 w-[339px] h-[265px] bg-no-repeat bg-right-bottom lg:bg-left-bottom pointer-events-none select-none z-0"
            style={{ backgroundImage: 'url("/src/assets/images/icons/icon-4.png")' }}
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-full top-0 h-full w-[164px] z-10 fluid-torn-divider pointer-events-none select-none"
          />

          <div className="relative z-10 w-full max-w-[1160px] mx-auto lg:mx-0 lg:max-w-[500px]">
            <SectionTitle
              title={
                <>
                  Upcoming Our
                  <br />
                  Beverage
                </>
              }
              description="Summer brings our brightest cold-pressed seasonal pours—chilled ruby watermelon lime slushy, sunlit Alphonso mango nectar, and crushed mint spritzers served ice-cold all afternoon."
            />
            <div className="mt-8">
              <PillButton label="All Product" variant="sand" href="#" />
            </div>
          </div>
        </div>

        <div
          className="relative lg:min-h-full bg-cover bg-center"
          style={{ backgroundImage: 'url("/src/assets/images/resource/image-1.jpg")' }}
        >
          <img
            src="/src/assets/images/resource/image-1.jpg"
            alt="Tall sparkling glasses of red watermelon slushy and golden mango juice outdoors"
            className="w-full h-auto block lg:hidden"
          />
        </div>
      </div>
    </section>
  );
}

