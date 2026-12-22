export interface HeroSlide {
  bgColor: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  ctaLabel: string;
  mainImage: string;
  mainAlt: string;
  iconOne: string;
  iconTwo: string;
  iconThree: string;
  iconsStrip: string;
}

export interface BeverageCategory {
  id: string;
  title: string;
  count: number;
  image: string;
}

export interface DetoxIngredient {
  id: string;
  name: string;
  summary: string;
  iconImage: string;
  side: 'left' | 'right';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  category: string;
  title: string;
  date: string;
  comments: number;
  image: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export const HERO_SLIDE: HeroSlide = {
  bgColor: '#beb996',
  titleLine1: 'Healthy',
  titleLine2: 'Smoothie',
  description:
    'Cold-blended green kiwi, crisp orchard apples, fresh ginger root, and garden mint crafted daily for effortless vitality.',
  ctaLabel: 'Buy Now',
  mainImage: '/src/assets/images/main-slider/content-image-1.png',
  mainAlt: 'Two mason jars of green kiwi smoothie garnished with fresh raspberries, mint, green apple, and ginger',
  iconOne: '/src/assets/images/main-slider/icon-1.png',
  iconTwo: '/src/assets/images/main-slider/icon-2.png',
  iconThree: '/src/assets/images/main-slider/icon-3.png',
  iconsStrip: '/src/assets/images/main-slider/icons.png',
};

export const BEVERAGE_CATEGORIES: BeverageCategory[] = [
  { id: 'milkshake', title: 'Milkshake', count: 3, image: '/src/assets/images/resource/beverage-1.jpg' },
  { id: 'frappe', title: 'Frappe', count: 3, image: '/src/assets/images/resource/beverage-2.jpg' },
  { id: 'boba-drinks', title: 'Boba Drinks', count: 3, image: '/src/assets/images/resource/beverage-3.jpg' },
  { id: 'mojito', title: 'Mojito', count: 3, image: '/src/assets/images/resource/beverage-4.jpg' },
  { id: 'slushy', title: 'Slushy', count: 3, image: '/src/assets/images/resource/beverage-5.jpg' },
  { id: 'hot-chocolate', title: 'Hot Chocolate', count: 3, image: '/src/assets/images/resource/beverage-6.jpg' },
  { id: 'smoothie', title: 'Smoothie', count: 3, image: '/src/assets/images/resource/beverage-7.jpg' },
  { id: 'coffee', title: 'Coffee', count: 3, image: '/src/assets/images/resource/beverage-8.jpg' },
];

export const DETOX_INGREDIENTS: DetoxIngredient[] = [
  {
    id: 'cucumber',
    name: 'Cucumber',
    summary: 'Crisp hydrating base rich in silica and cooling minerals.',
    iconImage: '/src/assets/images/resource/recipe-1.png',
    side: 'left',
  },
  {
    id: 'apple',
    name: 'Apple',
    summary: 'Cold-pressed orchard sweetness balanced with crisp fiber.',
    iconImage: '/src/assets/images/resource/recipe-2.png',
    side: 'left',
  },
  {
    id: 'lemon',
    name: 'Lemon',
    summary: 'Freshly squeezed citrus juice for vibrant morning vitamin C.',
    iconImage: '/src/assets/images/resource/recipe-3.png',
    side: 'right',
  },
  {
    id: 'fresh-water',
    name: 'Fresh Water',
    summary: 'Chilled triple-filtered spring water for a clean light finish.',
    iconImage: '/src/assets/images/resource/recipe-4.png',
    side: 'right',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'meredith',
    name: 'Meredith Grant',
    role: 'Host Mother',
    quote:
      'Every morning starts with Foodily’s green kiwi smoothie and a bottle of fresh orange press for the kids. The flavors taste genuinely orchard-picked, never syrupy, and you can tell real fruit goes into every glass.',
    avatar: '/src/assets/images/resource/author-1.jpg',
  },
  {
    id: 'daniel',
    name: 'Daniel Brooks',
    role: 'Neighborhood Runner',
    quote:
      'After my Saturday morning loop, their watermelon slushy and detox citrus bottle hit the spot every single time. Crisp, ice-cold, and balanced—it has become a weekend ritual for our whole running club.',
    avatar: '/src/assets/images/resource/author-1.jpg',
  },
  {
    id: 'claire',
    name: 'Claire Bennett',
    role: 'Pastry Baker',
    quote:
      'As someone obsessed with ingredients, I appreciate how clean the menu is. The brown sugar boba and cinnamon latte pair wonderfully with our morning pastries without overpowering them.',
    avatar: '/src/assets/images/resource/author-1.jpg',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'berry-immunity-blend',
    category: 'SMOOTHIE',
    title: 'Ruby Berry & Citrus Immunity Morning Blend',
    date: 'May 21, 2025',
    comments: 2,
    image: '/src/assets/images/resource/news-1.jpg',
  },
  {
    id: 'golden-mango-sunrise',
    category: 'SMOOTHIE',
    title: 'Golden Mango & Banana Sunshine Press',
    date: 'May 21, 2025',
    comments: 2,
    image: '/src/assets/images/resource/news-2.jpg',
  },
  {
    id: 'kiwi-matcha-boost',
    category: 'SMOOTHIE',
    title: 'Green Kiwi Matcha & Ginger Energy Jar',
    date: 'May 21, 2025',
    comments: 2,
    image: '/src/assets/images/resource/news-3.jpg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    image: '/src/assets/images/gallery/1.jpg',
    alt: 'Fresh ruby berry juice and sliced oranges on sunlit white counter',
    caption: 'Morning citrus press & ruby berry pour',
  },
  {
    id: 'gal-2',
    image: '/src/assets/images/gallery/2.jpg',
    alt: 'Artisanal dark hot chocolate topped with fluffy cocoa-dusted marshmallows',
    caption: 'Cozy single-origin toasted marshmallow cocoa',
  },
  {
    id: 'gal-3',
    image: '/src/assets/images/gallery/3.jpg',
    alt: 'Overhead view of pink berry smoothie bowl topped with blackberries and mint',
    caption: 'Wild blackberry & mint smoothie bowl',
  },
  {
    id: 'gal-4',
    image: '/src/assets/images/gallery/4.jpg',
    alt: 'Creamy brown sugar boba milk tea with caramelized swirls and pearls',
    caption: 'Small-batch brown sugar tiger boba',
  },
  {
    id: 'gal-5',
    image: '/src/assets/images/gallery/5.jpg',
    alt: 'Chilled ruby red watermelon slushy glasses with fresh lime and mint',
    caption: 'Sunlit ruby watermelon lime slushy',
  },
];
