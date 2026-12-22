import { Expand, Share2 } from 'lucide-react';
import { BLOG_POSTS } from '../../data/foodilyData';
import { SectionTitle } from '../common/SectionTitle';

export function BlogSection() {
  return (
    <section id="blog" className="relative bg-white pt-10 pb-24 lg:pb-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="hidden xl:block absolute left-0 top-0 z-0 w-[304px] h-[780px] bg-no-repeat pointer-events-none select-none"
        style={{ backgroundImage: 'url("/src/assets/images/background/pattern-5.png")' }}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8">
        <SectionTitle
          subtitle="News & Recipe"
          title="Our Fruitsome Blog"
          description="Seasonal cold-press blends, simple home smoothie recipes, and kitchen tips straight from our baristas and juicers."
          centered
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="group bg-[#f5f6fb] transition-shadow duration-300 hover:shadow-[0_10px_22px_rgba(0,0,0,0.1)] flex flex-col"
            >
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="relative aspect-[370/316] w-full overflow-hidden bg-[#f6f5f2] block"
                aria-label={post.title}
              >
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                <span
                  aria-hidden="true"
                  className="news-overlay-curtain absolute inset-0 flex items-center justify-center text-white"
                >
                  <span className="w-12 h-12 rounded-full border-2 border-white flex items-center justify-center bg-white/15">
                    <Expand className="w-5 h-5" />
                  </span>
                </span>
              </a>

              <div className="px-4 py-7 text-center flex-1 flex flex-col items-center bg-[#f5f6fb]">
                <span className="inline-block bg-[#91ad41] text-white text-[12px] font-medium tracking-[0.04em] uppercase px-[18px] py-[2px] rounded-[8px]">
                  {post.category}
                </span>
                <h3 className="mt-4 text-[16px] font-semibold leading-[1.45] text-[#27272f]">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-[#de9190] transition-colors"
                  >
                    {post.title}
                  </a>
                </h3>
                <div className="mt-auto pt-3 flex items-center justify-center gap-3 text-[12.5px] text-[#777777] whitespace-nowrap">
                  <span>{post.date}</span>
                  <span className="tabular-nums">{post.comments} Comments</span>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center gap-1 hover:text-[#27272f]"
                  >
                    <Share2 className="w-3 h-3" />
                    Share
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

