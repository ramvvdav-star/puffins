import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Compass,
  Heart,
  Layers,
  Palette,
  Smile,
  Sparkles,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { PuffinMascot } from '../components/PuffinMascot';

const learningPillars = [
  {
    id: 'play-based',
    title: 'Play-Based Learning',
    kicker: 'Natural Curiosity',
    description:
      'Play is how young brains test ideas, make choices, and discover patterns without fear of mistakes. Guided and free play sit at the heart of the classroom.',
    example: 'Sorting colourful wooden shapes into imaginative towers and bridges.',
    surface: 'bg-sunshine-soft/55',
    icon: Smile,
  },
  {
    id: 'activity-based',
    title: 'Activity-Based Learning',
    kicker: 'Hands-On Engagement',
    description:
      'Instead of passive memorisation, children learn concepts by touching, pouring, matching, building, and participating actively.',
    example: 'Matching letter sounds to tactile objects inside a discovery basket.',
    surface: 'bg-sky-soft/55',
    icon: Layers,
  },
  {
    id: 'experiential',
    title: 'Experiential Learning',
    kicker: 'Real-World Observation',
    description:
      'Children remember deeply when they experience concepts directly—watching plants drink water, feeling sand textures, or observing shadows.',
    example: 'Watering classroom marigold pots and watching leaves sprout week by week.',
    surface: 'bg-mint-soft/55',
    icon: Compass,
  },
  {
    id: 'language',
    title: 'Language & Communication',
    kicker: 'Expression & Listening',
    description:
      'Rich storytelling, action rhymes, puppet play, and warm conversations encourage children to express needs and ideas clearly.',
    example: 'Retelling picture stories with puppets during cozy circle time.',
    surface: 'bg-coral-soft/55',
    icon: BookOpen,
  },
  {
    id: 'creativity',
    title: 'Creativity & Imagination',
    kicker: 'Open-Ended Making',
    description:
      'Painting, clay sculpting, music, and pretend-play corners allow children to invent, combine colours, and think originally.',
    example: 'Creating paper boats and clay animals at the classroom art table.',
    surface: 'bg-lavender-soft/60',
    icon: Palette,
  },
  {
    id: 'social-emotional',
    title: 'Social & Emotional Development',
    kicker: 'Kindness & Confidence',
    description:
      'Children learn turn-taking, empathy, naming emotions, and feeling comfortable around peers and caring adults.',
    example: 'Practising gentle sharing and welcoming friends each morning.',
    surface: 'bg-sunshine-soft/45',
    icon: Heart,
  },
  {
    id: 'numeracy-literacy',
    title: 'Early Numeracy & Literacy',
    kicker: 'Playful Readiness',
    description:
      'Counting blocks, spotting patterns, listening for phonetic sounds, and scribbling joyfully lay gentle readiness for formal schooling.',
    example: 'Counting steps, wooden beads, and matching sound cards through games.',
    surface: 'bg-sky-soft/45',
    icon: Calculator,
  },
  {
    id: 'physical',
    title: 'Physical Development',
    kicker: 'Fine & Gross Motor',
    description:
      'Both big movements (hopping, balancing, stretching) and small finger muscles (beading, painting, clay) grow strong together.',
    example: 'Rhythm movement games outdoors paired with clay sculpting indoors.',
    surface: 'bg-mint-soft/45',
    icon: Sparkles,
  },
];

// Keep unused icon import clean: replace Run (not in lucide) cleanly—wait let's check lucide icons!
// Good catch! Let's inspect: `Run` is NOT a standard lucide-react export (Footprints or Activity is!). Notice I used Sparkles above, so I shouldn't import `Run` at all!

export default function LearningApproach() {
  const [selectedId, setSelectedId] = useState(learningPillars[0].id);
  const selected = learningPillars.find((p) => p.id === selectedId) ?? learningPillars[0];

  return (
    <>
      <SEOHead
        title="Learning Approach | Puffins Play School, Kotla Vihar"
        description="Discover how Puffins Play School blends play-based, activity-based, and experiential early learning across language, creativity, numeracy, and physical growth."
      />

      <section className="bg-gradient-to-b from-mint-soft/40 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-mint">Proposed Learning Philosophy</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-navy leading-tight">
              How Little Learners Discover the World
            </h1>
            <p className="text-base sm:text-lg text-navy-muted leading-relaxed">
              Our proposed approach focuses on whole-child development—balancing joyful play, hands-on curiosity, emotional comfort, and gentle early readiness without rigid classroom pressure.
            </p>
            <p className="text-xs text-navy-muted">
              Note: Specific curriculum frameworks or formal affiliations are not claimed unless confirmed directly by Puffins Play School.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-3">
              <div className="aspect-4/3 overflow-hidden rounded-[1.5rem]">
                <SafeImage
                  src="/src/assets/images/activity_story_music_1796464404088.jpg"
                  alt="Illustrative storytelling and music learning corner featuring the Puffins mascot reading"
                  fallbackTitle="Learning Through Story and Play"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Whole-Child Learning Diagram */}
      <section className="py-16 sm:py-20 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Interactive Learning Map"
            title="Eight Connected Pillars of Early Growth"
            description="Select any learning pillar to explore how it shows up in everyday classroom moments."
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {learningPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isSelected = pillar.id === selected.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setSelectedId(pillar.id)}
                    className={`rounded-3xl border p-5 text-left transition-all ${
                      isSelected
                        ? 'border-navy bg-navy text-cream shadow-sm'
                        : 'border-navy/10 bg-cream/60 text-navy hover:bg-cream'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold tabular-nums ${
                          isSelected ? 'text-sunshine' : 'text-navy-muted'
                        }`}
                      >
                        0{idx + 1} · {pillar.kicker}
                      </span>
                      <Icon
                        className={`h-5 w-5 ${isSelected ? 'text-sunshine' : 'text-sky'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 font-display text-lg font-bold">{pillar.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-navy/10 bg-cream p-7 sm:p-8 sticky top-24">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-sky">{selected.kicker}</p>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy">
                    {selected.title}
                  </h2>
                </div>
                <PuffinMascot pose="paint" size={76} />
              </div>

              <p className="mt-4 text-base text-navy-muted leading-relaxed">
                {selected.description}
              </p>

              <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-5">
                <p className="text-xs font-bold text-mint">In Everyday Practice</p>
                <p className="mt-1.5 text-sm text-navy leading-relaxed">{selected.example}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-navy/10">
                <Link
                  to="/programs"
                  className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-sky transition-colors"
                >
                  <span>See How Programs Apply This</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-cream">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-navy">
            Want to See These Play Corners in Person?
          </h2>
          <p className="mt-3 text-base text-navy-muted">
            Connect with Puffins Play School in Kotla Vihar to ask about our daily activities and schedule a family visit.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-2xl bg-sunshine px-6 py-3.5 text-base font-bold text-navy hover:bg-amber-300 transition-colors"
            >
              <span>Enquire for Admission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/activities"
              className="inline-flex items-center gap-2 rounded-2xl border border-navy/20 bg-white px-6 py-3.5 text-base font-bold text-navy hover:bg-cream-dark transition-colors"
            >
              <span>Explore Activities</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
