import { Plus } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/foodilyData';

export function GalleryStripSection() {
  return (
    <section id="gallery" aria-label="Foodily Photo Gallery" className="relative w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {GALLERY_ITEMS.map((item, idx) => {
          const visibilityClass =
            idx === 1 ? 'hidden md:block' : idx === 2 ? 'hidden lg:block' : idx >= 3 ? 'hidden xl:block' : '';
          return (
            <a
              key={item.id}
              href="#"
              onClick={(e) => e.preventDefault()}
              className={`group relative aspect-square overflow-hidden bg-neutral-100 block ${visibilityClass}`}
              aria-label={item.caption}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden="true"
                className="absolute inset-2.5 bg-[#27272f]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center border border-white/40"
              >
                <span className="w-11 h-11 rounded-full bg-white text-[#27272f] flex items-center justify-center shadow-md transform scale-75 group-hover:scale-100 transition-transform duration-300">
                  <Plus className="w-5 h-5" />
                </span>
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

