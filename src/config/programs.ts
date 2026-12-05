export type ProgramColorTheme = 'sunshine' | 'sky' | 'coral' | 'mint' | 'lavender';

export interface ProgramItem {
  id: string;
  slug: string;
  name: string;
  suggestedAgeRange: string;
  ageConfirmationNote: string;
  shortTagline: string;
  description: string;
  theme: ProgramColorTheme;
  illustrationKey: 'playgroup' | 'prenursery' | 'nursery' | 'kindergarten' | 'daycare';
  learningObjectives: string[];
  developmentAreas: {
    cognitive: string;
    language: string;
    motor: string;
    social: string;
    creative: string;
  };
  exampleActivities: string[];
  parentInfo: string;
}

export const programsData: ProgramItem[] = [
  {
    id: 'playgroup',
    slug: 'playgroup',
    name: 'Playgroup',
    suggestedAgeRange: 'Approx. 1.5 – 2.5 Years',
    ageConfirmationNote: 'Suggested age range · For school confirmation',
    shortTagline: 'Gentle first steps into shared play, sensory wonder, and warm routines.',
    description:
      'Designed as a gentle bridge from home to school, Playgroup invites toddlers to explore textures, sounds, songs, and friendly group moments at their own comfortable pace.',
    theme: 'sunshine',
    illustrationKey: 'playgroup',
    learningObjectives: [
      'Build comfort and trust in a warm classroom setting outside home',
      'Explore foundational sensory awareness through touch, colour, and sound',
      'Encourage early listening, joyful movement, and curiosity',
    ],
    developmentAreas: {
      cognitive: 'Matching simple shapes, exploring cause and effect with stacking toys, and recognising everyday objects.',
      language: 'Action songs, naming familiar items, picture-book pointing, and warm conversational cues.',
      motor: 'Soft ball rolling, chunky peg puzzles, finger painting, and balanced indoor movement.',
      social: 'Practising gentle sharing, greeting friends, and feeling settled with caring educators.',
      creative: 'Exploring safe natural textures, scribbling with chunky crayons, and clapping to rhythm.',
    },
    exampleActivities: [
      'Sensory basket discovery',
      'Circle-time rhymes and finger plays',
      'Chunky block stacking and sorting',
      'Water and sand scoop play',
    ],
    parentInfo:
      'Program availability, batch timings, and age eligibility are shared directly by the school upon enquiry.',
  },
  {
    id: 'pre-nursery',
    slug: 'pre-nursery',
    name: 'Pre-Nursery',
    suggestedAgeRange: 'Approx. 2.5 – 3.5 Years',
    ageConfirmationNote: 'Suggested age range · For school confirmation',
    shortTagline: 'Sparking expressive speech, imaginative play, and joyful independence.',
    description:
      'Pre-Nursery encourages growing toddlers to ask questions, build new words through stories, and enjoy collaborative play corners with increasing confidence.',
    theme: 'sky',
    illustrationKey: 'prenursery',
    learningObjectives: [
      'Strengthen expressive vocabulary through picture stories and puppetry',
      'Develop hand–eye coordination through clay, lacing, and building play',
      'Nurture everyday independence and friendly peer interactions',
    ],
    developmentAreas: {
      cognitive: 'Sorting by colour and size, early counting through songs, and simple pattern recognition.',
      language: 'Story retelling, picture vocabulary cards, and joyful group conversation circles.',
      motor: 'Playdough sculpting, spooning/pouring practical life tasks, and outdoor obstacle hops.',
      social: 'Taking turns during games, expressing feelings with words, and caring for classroom toys.',
      creative: 'Sponge stamping, paper tearing and collage, and expressive music-and-freeze games.',
    },
    exampleActivities: [
      'Puppet storytelling theatre',
      'Colour and shape treasure hunts',
      'Playdough and clay exploration',
      'Rhythm instruments circle',
    ],
    parentInfo:
      'Program details and settling-in guidance are provided during your school visit or phone enquiry.',
  },
  {
    id: 'nursery',
    slug: 'nursery',
    name: 'Nursery',
    suggestedAgeRange: 'Approx. 3.5 – 4.5 Years',
    ageConfirmationNote: 'Suggested age range · For school confirmation',
    shortTagline: 'Playful foundations in phonics, numbers, storytelling, and creative making.',
    description:
      'In Nursery, children connect curiosity with structured discovery—exploring early letter sounds, playful counting, nature observations, and expressive art projects.',
    theme: 'coral',
    illustrationKey: 'nursery',
    learningObjectives: [
      'Introduce joyful pre-reading, phonics awareness, and number sense through hands-on play',
      'Cultivate curiosity through guided nature, science, and craft projects',
      'Strengthen confidence in speaking and listening within small groups',
    ],
    developmentAreas: {
      cognitive: 'Number-to-object correspondence, sequencing events in stories, and curiosity-led sorting.',
      language: 'Phonetic sound games, show-and-tell sharing, and rich read-aloud discussions.',
      motor: 'Pre-writing pattern strokes, child-safe scissor snips, bead threading, and outdoor relay games.',
      social: 'Team block-building projects, empathy in pretend play, and classroom helper routines.',
      creative: 'Origami paper folding, brush painting, dramatic role-play corners, and seasonal crafts.',
    },
    exampleActivities: [
      'Phonics sound treasure baskets',
      'Seed-sprouting nature journals',
      'Pretend market and kitchen role-play',
      'Storybook illustration studio',
    ],
    parentInfo:
      'Parents can confirm exact Nursery admission criteria and academic session dates with the school office.',
  },
  {
    id: 'kindergarten',
    slug: 'kindergarten',
    name: 'Kindergarten',
    suggestedAgeRange: 'Approx. 4.5 – 6 Years',
    ageConfirmationNote: 'Suggested age range · For school confirmation',
    shortTagline: 'Building curious thinkers ready for primary school with joy and confidence.',
    description:
      'Kindergarten brings together early literacy, logical thinking, expressive communication, and collaborative projects so children transition smoothly and happily into primary years.',
    theme: 'mint',
    illustrationKey: 'kindergarten',
    learningObjectives: [
      'Build confident early reading, storytelling, and joyful number reasoning',
      'Encourage problem-solving, curiosity-driven projects, and independent expression',
      'Foster emotional readiness, teamwork, and responsibility for primary school',
    ],
    developmentAreas: {
      cognitive: 'Early addition/subtraction concepts with manipulatives, observation, and logical puzzles.',
      language: 'Sight words, short sentence building, expressive reading circles, and creative storytelling.',
      motor: 'Comfortable pencil grip, neat letter-form practice, craft precision, and active outdoor play.',
      social: 'Collaborative group tasks, respectful listening, and confidence speaking in front of peers.',
      creative: 'Thematic diorama building, folk tales & theatre, and mixed-media art showcases.',
    },
    exampleActivities: [
      'Word-building wooden tile games',
      'Hands-on measuring and kitchen math',
      'Show-and-tell discovery presentations',
      'Collaborative garden & weather charts',
    ],
    parentInfo:
      'Please connect with Puffins Play School to confirm Kindergarten availability (LKG / UKG structure) for the upcoming session.',
  },
  {
    id: 'daycare',
    slug: 'daycare',
    name: 'Daycare',
    suggestedAgeRange: 'Extended Care · Age Confirmation Required',
    ageConfirmationNote: 'Proposed care option · Availability & timings for school confirmation',
    shortTagline: 'A calm, attentive afternoon haven for rest, quiet play, and creative unwinding.',
    description:
      'Proposed for families seeking extended care beyond morning preschool hours, offering a balanced rhythm of unhurried rest, nourishing snack breaks, storytelling, and gentle play.',
    theme: 'lavender',
    illustrationKey: 'daycare',
    learningObjectives: [
      'Provide a serene, comforting afternoon routine that feels warm and unhurried',
      'Balance quiet rest and story time with gentle creative engagement',
      'Support consistent daily habits in a supervised setting',
    ],
    developmentAreas: {
      cognitive: 'Relaxed puzzle time, picture matching, and calm board games.',
      language: 'Quiet afternoon read-alouds and cosy conversational time.',
      motor: 'Gentle indoor stretching, building bricks, and fine-motor craft corners.',
      social: 'Mixed-age kindness, cosy snack routines, and calm group camaraderie.',
      creative: 'Free drawing, soft music listening, and quiet imaginative play.',
    },
    exampleActivities: [
      'Cosy afternoon story corner',
      'Quiet rest and soothing music',
      'Afternoon snack break routine',
      'Free-choice craft and block table',
    ],
    parentInfo:
      'Daycare availability, extended hours, and supervision details are subject to confirmation directly with the school.',
  },
];
