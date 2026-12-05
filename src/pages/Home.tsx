import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Compass,
  HeartHandshake,
  Leaf,
  MapPin,
  Music,
  Palette,
  Phone,
  Smile,
  Sparkles,
  Sun,
  Users,
  ExternalLink,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SEOHead } from '../components/SEOHead';
import { PuffinMascot } from '../components/PuffinMascot';
import { SafeImage } from '../components/SafeImage';
import { SectionHeading } from '../components/SectionHeading';
import { ProgramCard } from '../components/ProgramCard';
import { GalleryGrid } from '../components/GalleryGrid';
import { TestimonialCard } from '../components/TestimonialCard';
import { schoolInfo } from '../config/schoolInfo';
import { programsData } from '../config/programs';
import {
  illustrativeDailyRoutine,
  learningBeyondBooks,
} from '../config/activities';

const whyExploreItems = [
  {
    number: '01',
    title: 'Learning Through Play',
    description:
      'Children naturally make sense of the world when play is purposeful, joyful, and unhurried—turning everyday curiosity into lasting understanding.',
    icon: Sun,
    surface: 'bg-sunshine-soft/45',
  },
  {
    number: '02',
    title: 'Creative Exploration',
    description:
      'Open-ended art, music, stories, and pretend play invite little learners to imagine possibilities and express ideas in their own voice.',
    icon: Palette,
    surface: 'bg-coral-soft/45',
  },
  {
    number: '03',
    title: 'Social Development',
    description:
      'Small group circles, turn-taking games, and shared play help children practise kindness, empathy, and comfortable communication.',
    icon: Users,
    surface: 'bg-sky-soft/45',
  },
  {
    number: '04',
    title: 'Interactive Activities',
    description:
      'Hands-on sensory trays, wooden blocks, nature observation, and storytelling keep young minds actively engaged beyond passive worksheets.',
    icon: Blocks,
    surface: 'bg-mint-soft/45',
  },
  {
    number: '05',
    title: 'Early Learning Foundations',
    description:
      'Playful exposure to sounds, words, patterns, and numbers builds gentle readiness and genuine enthusiasm for primary school years.',
    icon: BookOpen,
    surface: 'bg-lavender-soft/50',
  },
  {
    number: '06',
    title: 'A Welcoming Environment',
    description:
      'A calm, friendly atmosphere where children feel noticed, listened to, and reassured as they take their earliest independent steps.',
    icon: HeartHandshake,
    surface: 'bg-white',
  },
];

const philosophyPillars = [
  {
    id: 'curiosity',
    title: 'Curiosity',
    summary: 'Asking questions, touching textures, and wondering how everyday things work.',
    detail:
      'We encourage children to observe closely—whether noticing how seeds sprout in a pot or how wooden blocks balance into a tall bridge.',
  },
  {
    id: 'imagination',
    title: 'Imagination',
    summary: 'Turning cardboard boxes, puppets, and picture books into rich worlds of play.',
    detail:
      'Imaginative role-play and storytelling give young minds freedom to invent scenarios, try new roles, and explore ideas without pressure.',
  },
  {
    id: 'confidence',
    title: 'Confidence',
    summary: 'Celebrating small efforts so children feel proud to try new tasks.',
    detail:
      'Warm encouragement during circle time, art sharing, and everyday routines helps shy learners open up at their own comfortable rhythm.',
  },
  {
    id: 'communication',
    title: 'Communication',
    summary: 'Listening warmly and finding words for thoughts, stories, and feelings.',
    detail:
      'Songs, rhymes, picture conversations, and friendly peer chats build expressive vocabulary and attentive listening naturally.',
  },
  {
    id: 'creativity',
    title: 'Creativity',
    summary: 'Expressing ideas through colour, rhythm, clay, movement, and craft.',
    detail:
      'Rather than copying identical templates, children experiment with brushes, paper, and sound to create work that feels uniquely theirs.',
  },
  {
    id: 'independence',
    title: 'Independence',
    summary: 'Practising self-help habits like tidying toys, pouring water, and packing bags.',
    detail:
      'Age-appropriate practical routines nurture a quiet sense of “I can do it myself” that supports lifelong readiness.',
  },
  {
    id: 'emotional',
    title: 'Emotional Development',
    summary: 'Feeling safe, understood, and kind toward oneself and friends.',
    detail:
      'Gentle guidance helps children name big feelings, wait their turn kindly, and build trusting relationships outside home.',
  },
];

const beyondBooksIcons = {
  palette: Palette,
  music: Music,
  book: BookOpen,
  sparkles: Sparkles,
  blocks: Blocks,
  leaf: Leaf,
};

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [activePhilosophyId, setActivePhilosophyId] = useState(philosophyPillars[0].id);
  const [activeRoutineId, setActiveRoutineId] = useState(illustrativeDailyRoutine[0].id);

  const selectedPhilosophy =
    philosophyPillars.find((p) => p.id === activePhilosophyId) ?? philosophyPillars[0];
  const selectedRoutine =
    illustrativeDailyRoutine.find((r) => r.id === activeRoutineId) ??
    illustrativeDailyRoutine[0];

  return (
    <>
      <SEOHead
        title="Puffins Play School | Preschool in Kotla Vihar, New Delhi"
        description="Puffins Play School in Kotla Vihar, Tilangpur Kotla, New Delhi offers a joyful, play-based early childhood learning experience. Enquire for admissions."
      />

      {/* SECTION 2: HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream via-sunshine-soft/25 to-cream pt-10 pb-16 sm:pt-14 sm:pb-24">
        {/* Subtle Organic Backdrop Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-sky-soft/60 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-coral-soft/50 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-sm font-bold text-sky">
                Puffins Play School · Kotla Vihar, New Delhi
              </p>

              <h1
                className="font-display font-bold tracking-tight text-navy leading-[1.08]"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.75rem)' }}
              >
                Where Little Minds Grow Into Big Dreams!
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-navy-muted leading-relaxed">
                Every child has a world of imagination waiting to unfold. At Puffins Play School, we make every little discovery a beautiful learning experience.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 rounded-2xl bg-sunshine px-6 py-3.5 text-base font-bold text-navy shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-300 whitespace-nowrap"
                >
                  <span>Enquire for Admission</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-2xl border border-navy/20 bg-white px-6 py-3.5 text-base font-bold text-navy transition-colors hover:bg-cream-dark whitespace-nowrap"
                >
                  <span>Explore Our School</span>
                </Link>
              </div>

              <div className="pt-3 border-t border-navy/10 flex items-center gap-4">
                <PuffinMascot pose="wave" size={64} />
                <div>
                  <p className="font-display text-base font-bold text-navy">
                    Little Discoveries. Happy Childhoods. Bright Futures.
                  </p>
                  <p className="text-xs text-navy-muted">
                    Tap Pip our mascot to say hello · Warm, play-centred early learning
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-[2rem] border border-navy/10 bg-white p-3 shadow-sm">
                <div className="aspect-16/10 overflow-hidden rounded-[1.5rem] bg-sunshine-soft/30">
                  <SafeImage
                    src="/src/assets/images/hero_puffins_illustration_1796464402711.jpg"
                    alt="Storybook illustration of the friendly Puffins penguin mascot exploring wooden number blocks, storybooks, paintbrushes, and paper planes in a sunny classroom"
                    loading="eager"
                    fallbackTitle="Welcome to Puffins Play School"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: WELCOME TO PUFFINS */}
      <section className="py-16 sm:py-24 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-navy/10 bg-cream p-3">
                <div className="aspect-4/3 overflow-hidden rounded-[1.5rem]">
                  <SafeImage
                    src="/src/assets/images/welcome_classroom_scene_1796464403474.jpg"
                    alt="Illustrative sunlit early childhood classroom with wooden tables, stacking toys, plants, and a cosy reading nook"
                    fallbackTitle="A Warm Learning Environment"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="Welcome to Puffins"
                title="A Happy Place to Learn, Play & Grow."
                description="Early childhood is a season of pure wonder. When children feel safe, unhurried, and warmly encouraged, every block tower, story circle, and painted canvas builds meaningful confidence."
              />

              <p className="text-base text-navy-muted leading-relaxed">
                At Puffins Play School in Kotla Vihar, we view play as a child’s most natural language. Through gentle routines, imaginative corners, music, and friendly peer interactions, children develop curiosity, expression, and social warmth side by side.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-navy/10 bg-sky-soft/35 p-5">
                  <Smile className="h-5 w-5 text-sky mb-2" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-navy">Joyful First Steps</h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Warm transitions that help toddlers settle with comfort and smiles.
                  </p>
                </div>
                <div className="rounded-2xl border border-navy/10 bg-mint-soft/35 p-5">
                  <Compass className="h-5 w-5 text-mint mb-2" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-navy">Hands-On Discovery</h3>
                  <p className="mt-1 text-sm text-navy-muted">
                    Tactile play, stories, and creative exploration every single day.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-navy px-6 py-3 text-sm font-bold text-cream hover:bg-slate-800 transition-colors"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY PARENTS SHOULD EXPLORE PUFFINS */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Guiding Principles"
            title="Why Parents Explore Puffins Play School"
            description="Every thoughtful detail of early childhood learning centres on how young children actually grow—through play, trust, curiosity, and warm human connection."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyExploreItems.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className={`rounded-3xl border border-navy/10 p-7 transition-transform duration-200 hover:-translate-y-1 ${item.surface}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tabular-nums text-navy-muted">
                      {item.number}
                    </span>
                    <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-navy-muted leading-relaxed">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR PROGRAMS */}
      <section className="py-16 sm:py-24 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              kicker="Proposed Learning Stages"
              title="Programs Designed for Growing Curiosity"
              description="Explore our proposed preschool stages below. Suggested age ranges and batch availability are clearly noted for direct confirmation with the school office."
            />
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-sky transition-colors whitespace-nowrap shrink-0"
            >
              <span>Compare All Programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programsData.map((program, idx) => (
              <ProgramCard key={program.id} program={program} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: LEARNING BEYOND BOOKS */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Experiential Discovery"
            title="Learning Beyond Books"
            description="Young children learn with their hands, ears, voices, and whole bodies. Here is how everyday experiences come alive."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {learningBeyondBooks.map((item) => {
              const Icon = beyondBooksIcons[item.iconKey];
              return (
                <article
                  key={item.id}
                  className="group overflow-hidden rounded-3xl border border-navy/10 bg-white transition-transform duration-200 hover:-translate-y-1 flex flex-col"
                >
                  {item.image ? (
                    <div className="aspect-4/3 overflow-hidden bg-cream-dark">
                      <SafeImage
                        src={item.image}
                        alt={`Illustrative scene for ${item.title}`}
                        fallbackTitle={item.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-4/3 flex flex-col items-center justify-center bg-gradient-to-br from-sky-soft/60 via-cream to-mint-soft/50 p-6">
                      <div className="rounded-2xl bg-white p-4 shadow-xs border border-navy/10">
                        <Icon className="h-10 w-10 text-navy" aria-hidden="true" />
                      </div>
                      <p className="mt-3 text-xs font-bold text-navy-muted">{item.subtitle}</p>
                    </div>
                  )}

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold text-sky">{item.subtitle}</p>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-navy-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: OUR LEARNING PHILOSOPHY */}
      <section className="py-16 sm:py-24 bg-lavender-soft/35 border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Our Learning Philosophy"
            title="Small Steps Today, Strong Foundations Tomorrow."
            description="Select any developmental focus below to see how gentle everyday moments nurture whole-child growth."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 flex flex-wrap lg:flex-col gap-2">
              {philosophyPillars.map((pillar, idx) => {
                const active = pillar.id === selectedPhilosophy.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePhilosophyId(pillar.id)}
                    className={`flex items-center justify-between rounded-2xl px-5 py-3.5 text-left transition-colors ${
                      active
                        ? 'bg-navy text-cream shadow-xs'
                        : 'border border-navy/10 bg-white text-navy hover:bg-cream'
                    }`}
                  >
                    <span className="font-display text-base font-bold">
                      0{idx + 1}. {pillar.title}
                    </span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${active ? 'text-sunshine' : 'text-navy-muted'}`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-navy/10 bg-white p-7 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-lavender">Developmental Focus</p>
                  <h3 className="mt-1 font-display text-3xl font-bold text-navy">
                    {selectedPhilosophy.title}
                  </h3>
                </div>
                <PuffinMascot pose="explore" size={76} />
              </div>
              <p className="mt-4 text-lg font-semibold text-navy">
                {selectedPhilosophy.summary}
              </p>
              <p className="mt-3 text-base text-navy-muted leading-relaxed">
                {selectedPhilosophy.detail}
              </p>
              <div className="mt-6 pt-5 border-t border-navy/10">
                <Link
                  to="/learning-approach"
                  className="inline-flex items-center gap-2 text-sm font-bold text-sky hover:text-navy transition-colors"
                >
                  <span>Explore Our Full Learning Approach</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: A DAY AT PUFFINS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Illustrative Daily Rhythm · Subject to School Confirmation"
            title="A Day at Puffins"
            description="Tap through this illustrative example of how a joyful morning flows for young children. Exact batch timings are shared by the school office."
          />

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {illustrativeDailyRoutine.map((step) => {
              const active = step.id === selectedRoutine.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveRoutineId(step.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? 'border-navy bg-sunshine-soft/65 shadow-xs'
                      : 'border-navy/10 bg-cream/60 hover:bg-cream'
                  }`}
                >
                  <p className="text-xs font-bold tabular-nums text-navy-muted">
                    {step.order} · {step.illustrativeWindow}
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-navy leading-snug">
                    {step.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-6 rounded-3xl border border-navy/10 bg-sky-soft/30 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-sky">
                Illustrative Step {selectedRoutine.order} · {selectedRoutine.illustrativeWindow}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy">
                {selectedRoutine.title}
              </h3>
              <p className="mt-3 text-base text-navy-muted leading-relaxed">
                {selectedRoutine.summary}
              </p>
              <p className="mt-3 text-sm font-bold text-navy">
                How it helps your child: <span className="font-normal text-navy-muted">{selectedRoutine.childBenefit}</span>
              </p>
            </div>
            <div className="shrink-0">
              <PuffinMascot pose="read" size={104} />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: PHOTO GALLERY PREVIEW */}
      <section className="py-16 sm:py-24 bg-cream border-t border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
            <SectionHeading
              kicker="Illustrative Visual Preview"
              title="Moments, Corners & Creativity"
              description="Browse illustrative scenes of classroom corners, creative play, and celebrations. Genuine school photographs will appear here once authorized by Puffins Play School."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-white px-5 py-2.5 text-sm font-bold text-navy hover:bg-cream-dark transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <GalleryGrid limit={6} showFilters />
        </div>
      </section>

      {/* SECTION 10: PARENT TESTIMONIALS */}
      <section className="py-16 sm:py-24 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Family Voices"
            title="Reflections from Parents"
            align="center"
            className="mb-10"
          />

          {schoolInfo.testimonials.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {schoolInfo.testimonials.map((t) => (
                <TestimonialCard key={t.id} testimonial={t} />
              ))}
            </div>
          ) : (
            <TestimonialCard />
          )}
        </div>
      </section>

      {/* SECTION 11: ADMISSIONS CTA */}
      <section className="py-16 sm:py-24 bg-sunshine-soft/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-navy/10 bg-white shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-5">
                <p className="text-sm font-bold text-coral">Admissions Open for Enquiry</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy leading-tight">
                  Your Child's Next Little Adventure Starts Here!
                </h2>
                <p className="text-base text-navy-muted leading-relaxed">
                  Discover a joyful beginning to your child’s learning journey. Connect with Puffins Play School to learn more about admissions, programs, and visiting the school in Kotla Vihar.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    to="/admissions"
                    className="inline-flex items-center gap-2 rounded-2xl bg-sunshine px-6 py-3.5 text-base font-bold text-navy hover:bg-amber-300 transition-colors whitespace-nowrap"
                  >
                    <span>Enquire Now</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-2xl border border-navy/20 bg-cream px-6 py-3.5 text-base font-bold text-navy hover:bg-cream-dark transition-colors whitespace-nowrap"
                  >
                    <span>Contact Our School</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 min-h-64 bg-sky-soft/30">
                <SafeImage
                  src="/src/assets/images/admissions_banner_illustration_1796464405160.jpg"
                  alt="Storybook illustration of Pip the penguin mascot walking along a flower path toward the welcoming Puffins Play School doorway"
                  fallbackTitle="Your Child's Next Adventure"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: LOCATION PREVIEW */}
      <section className="py-16 sm:py-24 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <SectionHeading
                kicker="Visit Our Neighbourhood School"
                title="Find Puffins Play School in Kotla Vihar"
                description="We welcome parents to call ahead and visit us along Nangloi–Najafgarh Road."
              />

              <div className="rounded-3xl border border-navy/10 bg-white p-6 space-y-4">
                <div>
                  <p className="font-display text-lg font-bold text-navy">{schoolInfo.name}</p>
                  <div className="mt-2 flex items-start gap-2.5 text-sm text-navy-muted">
                    <MapPin className="h-4 w-4 shrink-0 text-coral mt-1" aria-hidden="true" />
                    <span>{schoolInfo.address.full}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-sm">
                  <Phone className="h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <a
                    href={schoolInfo.phone.href}
                    className="font-bold text-navy hover:text-sky transition-colors"
                  >
                    {schoolInfo.phone.display}
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={schoolInfo.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-slate-800 transition-colors"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={schoolInfo.phone.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-navy/20 bg-cream px-5 py-2.5 text-sm font-bold text-navy hover:bg-cream-dark transition-colors"
                  >
                    <span>Call School</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white p-2 shadow-xs">
                <iframe
                  title="Map showing Puffins Play School in Kotla Vihar Phase 4, New Delhi"
                  src={schoolInfo.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-80 sm:h-96 w-full rounded-2xl border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
