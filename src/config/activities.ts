export interface BeyondBooksItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  accent: 'coral' | 'sky' | 'sunshine' | 'mint' | 'lavender';
  iconKey: 'palette' | 'music' | 'book' | 'sparkles' | 'blocks' | 'leaf';
}

export interface DailyRoutineStep {
  id: string;
  order: string;
  title: string;
  summary: string;
  childBenefit: string;
  illustrativeWindow: string;
  accent: 'sunshine' | 'sky' | 'coral' | 'mint' | 'lavender';
}

export type ActivityCategory =
  | 'All'
  | 'Arts and Crafts'
  | 'Music and Dance'
  | 'Storytelling'
  | 'Festivals'
  | 'Celebrations'
  | 'Indoor Activities'
  | 'Outdoor Activities'
  | 'Creative Projects';

export interface ActivityCatalogItem {
  id: string;
  title: string;
  category: Exclude<ActivityCategory, 'All'>;
  description: string;
  image: string;
  imageAlt: string;
  optionalDate?: string;
  galleryCategory: string;
}

export interface UpcomingEventItem {
  id: string;
  title: string;
  dateLabel: string;
  category: string;
  summary: string;
}

export const learningBeyondBooks: BeyondBooksItem[] = [
  {
    id: 'art-craft',
    title: 'Art & Craft',
    subtitle: 'Colour, texture & self-expression',
    description:
      'Finger painting, clay modelling, paper folding, and collage help tiny hands gain strength while children express ideas freely.',
    image: '/src/assets/images/activity_art_craft_1796464403018.jpg',
    accent: 'coral',
    iconKey: 'palette',
  },
  {
    id: 'music-movement',
    title: 'Music & Movement',
    subtitle: 'Rhythm, balance & joyful energy',
    description:
      'Action songs, wooden percussion instruments, and expressive movement build listening focus, coordination, and pure delight.',
    image: '/src/assets/images/activity_story_music_1796464404088.jpg',
    accent: 'lavender',
    iconKey: 'music',
  },
  {
    id: 'storytelling',
    title: 'Storytelling',
    subtitle: 'Imagination, vocabulary & empathy',
    description:
      'Picture-book circles, puppets, and character voices spark curiosity, strengthen listening, and nurture a warm love for language.',
    accent: 'sky',
    iconKey: 'book',
  },
  {
    id: 'sensory-play',
    title: 'Sensory Play',
    subtitle: 'Hands-on discovery & calm focus',
    description:
      'Safe sand, water, natural grains, and tactile sorting trays invite children to observe textures, pour, measure, and focus.',
    image: '/src/assets/images/activity_nature_sensory_1796464404512.jpg',
    accent: 'sunshine',
    iconKey: 'sparkles',
  },
  {
    id: 'building-construction',
    title: 'Building & Construction',
    subtitle: 'Spatial thinking & early math',
    description:
      'Wooden blocks, interlocking tiles, and balance towers teach cause and effect, teamwork, and joyful problem-solving.',
    accent: 'sky',
    iconKey: 'blocks',
  },
  {
    id: 'nature-exploration',
    title: 'Nature Exploration',
    subtitle: 'Curiosity about the living world',
    description:
      'Watering classroom plants, watching leaves and sunshine, and inspecting natural pebbles foster respect and wonder for nature.',
    accent: 'mint',
    iconKey: 'leaf',
  },
];

export const illustrativeDailyRoutine: DailyRoutineStep[] = [
  {
    id: 'welcome',
    order: '01',
    title: 'Welcome & Settling In',
    summary: 'Warm morning greetings, unhurried transitions, and quiet table toys to help every child feel at home.',
    childBenefit: 'Builds emotional security and a happy start to the day.',
    illustrativeWindow: 'Morning Arrival',
    accent: 'sunshine',
  },
  {
    id: 'circle-time',
    order: '02',
    title: 'Circle Time',
    summary: 'Welcome songs, weather and calendar talk, gentle movement, and sharing stories together as a group.',
    childBenefit: 'Encourages listening, social belonging, and confidence.',
    illustrativeWindow: 'Morning Gathering',
    accent: 'sky',
  },
  {
    id: 'interactive-learning',
    order: '03',
    title: 'Interactive Learning',
    summary: 'Playful theme-based discovery with wooden blocks, phonics sounds, counting manipulatives, and picture cards.',
    childBenefit: 'Nurtures early literacy, numeracy, and curiosity.',
    illustrativeWindow: 'Guided Discovery',
    accent: 'coral',
  },
  {
    id: 'creative-activities',
    order: '04',
    title: 'Creative Activities',
    summary: 'Hands-on painting, clay play, origami, or music corners where children imagine and create freely.',
    childBenefit: 'Strengthens fine-motor control and creative expression.',
    illustrativeWindow: 'Studio & Craft',
    accent: 'lavender',
  },
  {
    id: 'snack-break',
    order: '05',
    title: 'Snack Break',
    summary: 'Unhurried handwashing, eating together in a cheerful group, and practising tidy table habits.',
    childBenefit: 'Builds everyday independence and healthy social routines.',
    illustrativeWindow: 'Mid-Morning Pause',
    accent: 'mint',
  },
  {
    id: 'outdoor-movement',
    order: '06',
    title: 'Outdoor or Movement Play',
    summary: 'Active stretching, playful games, sensory sand/water exploration, and joyful gross-motor movement.',
    childBenefit: 'Supports physical coordination, balance, and teamwork.',
    illustrativeWindow: 'Active Play',
    accent: 'sunshine',
  },
  {
    id: 'storytelling',
    order: '07',
    title: 'Storytelling',
    summary: 'Cosy cushion reading time with picture books, rhymes, and calm reflection before heading home.',
    childBenefit: 'Expands imagination, vocabulary, and calm focus.',
    illustrativeWindow: 'Wind-Down Circle',
    accent: 'sky',
  },
  {
    id: 'goodbye-time',
    order: '08',
    title: 'Goodbye Time',
    summary: 'Packing up cubbies together, goodbye songs, and warm handovers with parents at pick-up.',
    childBenefit: 'Creates predictable closure and pride in a day well spent.',
    illustrativeWindow: 'Home Time',
    accent: 'coral',
  },
];

export const activityCategories: ActivityCategory[] = [
  'All',
  'Arts and Crafts',
  'Music and Dance',
  'Storytelling',
  'Festivals',
  'Celebrations',
  'Indoor Activities',
  'Outdoor Activities',
  'Creative Projects',
];

export const activitiesCatalog: ActivityCatalogItem[] = [
  {
    id: 'act-paint-origami',
    title: 'Brush Painting & Paper Boats',
    category: 'Arts and Crafts',
    description:
      'Children explore primary colours, gentle brushwork, and simple paper folding to create joyful take-home keepsakes.',
    image: '/src/assets/images/activity_art_craft_1796464403018.jpg',
    imageAlt: 'Illustrative preschool art table with paint pots, brushes, clay figures, and origami paper boats',
    galleryCategory: 'Activities',
  },
  {
    id: 'act-rhythm-circle',
    title: 'Xylophone & Rhythm Circle',
    category: 'Music and Dance',
    description:
      'Playful clapping games, tambourines, and wooden xylophone melodies that invite children to move in time with music.',
    image: '/src/assets/images/activity_story_music_1796464404088.jpg',
    imageAlt: 'Illustrative music and reading nook with wooden xylophone, tambourines, and penguin mascot',
    galleryCategory: 'Learning Moments',
  },
  {
    id: 'act-picture-book',
    title: 'Cosy Cushion Story Hour',
    category: 'Storytelling',
    description:
      'Interactive picture-book read-alouds where children predict endings, act out friendly characters, and share new words.',
    image: '/src/assets/images/activity_story_music_1796464404088.jpg',
    imageAlt: 'Illustrative storytelling corner with cushions and picture books',
    galleryCategory: 'Learning Moments',
  },
  {
    id: 'act-seasonal-crafts',
    title: 'Cultural & Seasonal Craft Mornings',
    category: 'Festivals',
    description:
      'Age-appropriate stories, paper lanterns, and joyful music introducing children to colours, kindness, and shared traditions.',
    image: '/src/assets/images/activity_art_craft_1796464403018.jpg',
    imageAlt: 'Illustrative craft garlands and bright preschool art projects',
    galleryCategory: 'Celebrations',
  },
  {
    id: 'act-milestone-days',
    title: 'Colour Days & Special Gatherings',
    category: 'Celebrations',
    description:
      'Cheerful theme mornings celebrating seasons, favourite colours, and children’s everyday milestones with smiles.',
    image: '/src/assets/images/admissions_banner_illustration_1796464405160.jpg',
    imageAlt: 'Illustrative preschool celebration path with flowers and paper stars',
    galleryCategory: 'Celebrations',
  },
  {
    id: 'act-block-puzzles',
    title: 'Wooden Blocks & Reading Nook',
    category: 'Indoor Activities',
    description:
      'Calm indoor discovery stations featuring wooden stacking rings, shape sorters, and child-friendly bookshelves.',
    image: '/src/assets/images/welcome_classroom_scene_1796464403474.jpg',
    imageAlt: 'Illustrative indoor preschool classroom with wooden tables, stacking toys, and reading nook',
    galleryCategory: 'Classrooms',
  },
  {
    id: 'act-garden-sensory',
    title: 'Garden Watering & Sensory Table',
    category: 'Outdoor Activities',
    description:
      'Hands-on sand and water pouring, tending marigold pots, and exploring leaves and sunlight in fresh morning air.',
    image: '/src/assets/images/activity_nature_sensory_1796464404512.jpg',
    imageAlt: 'Illustrative outdoor preschool sensory sand table and potted plants',
    galleryCategory: 'Activities',
  },
  {
    id: 'act-clay-collage',
    title: 'Clay Animals & Texture Collage',
    category: 'Creative Projects',
    description:
      'Multi-day little studio projects where children sculpt friendly animals and build collaborative wall murals.',
    image: '/src/assets/images/hero_puffins_illustration_1796464402711.jpg',
    imageAlt: 'Illustrative creative corner with paper planes, wooden blocks, and paint jars',
    galleryCategory: 'Events',
  },
];

// Add upcoming school events here when dates are confirmed.
export const upcomingEvents: UpcomingEventItem[] = [];
