export type GalleryCategory =
  | 'All'
  | 'Our School'
  | 'Classrooms'
  | 'Activities'
  | 'Celebrations'
  | 'Learning Moments'
  | 'Events';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  isIllustrativePreview: boolean;
  aspect: 'landscape' | 'square' | 'tall';
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Our School',
  'Classrooms',
  'Activities',
  'Celebrations',
  'Learning Moments',
  'Events',
];

// Replace or extend items with authorized school photographs when supplied by Puffins Play School.
export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Welcome Pathway & School Doorway',
    category: 'Our School',
    caption: 'Illustrative preview: A warm, welcoming entrance designed for joyful morning arrivals.',
    image: '/src/assets/images/admissions_banner_illustration_1796464405160.jpg',
    alt: 'Illustrative storybook scene of Puffins penguin mascot walking toward a bright play school doorway',
    isIllustrativePreview: true,
    aspect: 'landscape',
  },
  {
    id: 'gal-2',
    title: 'Sunlit Discovery Classroom',
    category: 'Classrooms',
    caption: 'Illustrative preview: Child-sized wooden furniture, natural light, and inviting play corners.',
    image: '/src/assets/images/welcome_classroom_scene_1796464403474.jpg',
    alt: 'Illustrative sunlit preschool classroom with wooden tables, stacking toys, and reading cushions',
    isIllustrativePreview: true,
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'Art, Clay & Origami Studio',
    category: 'Activities',
    caption: 'Illustrative preview: Hands-on painting, clay sculpting, and paper folding stations.',
    image: '/src/assets/images/activity_art_craft_1796464403018.jpg',
    alt: 'Illustrative preschool craft table with paint jars, brushes, clay figures, and paper boats',
    isIllustrativePreview: true,
    aspect: 'tall',
  },
  {
    id: 'gal-4',
    title: 'Storytelling & Rhythm Corner',
    category: 'Learning Moments',
    caption: 'Illustrative preview: Picture books, floor cushions, xylophones, and musical play.',
    image: '/src/assets/images/activity_story_music_1796464404088.jpg',
    alt: 'Illustrative cozy reading and music nook featuring the Puffins penguin mascot with a book',
    isIllustrativePreview: true,
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Garden & Sensory Play Table',
    category: 'Celebrations',
    caption: 'Illustrative preview: Watering plants, sensory sand-and-water exploration, and nature wonder.',
    image: '/src/assets/images/activity_nature_sensory_1796464404512.jpg',
    alt: 'Illustrative preschool outdoor garden with sand-water play table and blooming marigold pots',
    isIllustrativePreview: true,
    aspect: 'landscape',
  },
  {
    id: 'gal-6',
    title: 'Blocks, Books & Paper Planes',
    category: 'Events',
    caption: 'Illustrative preview: Imaginative building blocks, open stories, and playful mornings.',
    image: '/src/assets/images/hero_puffins_illustration_1796464402711.jpg',
    alt: 'Illustrative classroom scene with penguin mascot exploring wooden number blocks and storybooks',
    isIllustrativePreview: true,
    aspect: 'landscape',
  },
];
