import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Sparkles, Compass, Smile, ShieldCheck, Users } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { SafeImage } from '../components/SafeImage';
import { PuffinMascot } from '../components/PuffinMascot';
import { schoolInfo } from '../config/schoolInfo';

const valuesList = [
  {
    title: 'Kindness & Empathy',
    description: 'Teaching children to notice how others feel, share gently, and use caring words.',
    icon: Heart,
  },
  {
    title: 'Joyful Curiosity',
    description: 'Protecting a child’s natural urge to ask “why?” and discover answers through hands-on play.',
    icon: Sparkles,
  },
  {
    title: 'Safe Comfort',
    description: 'Maintaining a calm, predictable, reassuring setting where children feel secure away from home.',
    icon: ShieldCheck,
  },
  {
    title: 'Respect for Pace',
    description: 'Honouring each child’s unique rhythm—never rushing milestones, always encouraging progress.',
    icon: Compass,
  },
  {
    title: 'Warm Community',
    description: 'Partnering openly with parents and families across Kotla Vihar and nearby neighbourhoods.',
    icon: Users,
  },
  {
    title: 'Everyday Joy',
    description: 'Making mornings something little learners genuinely look forward to with bright smiles.',
    icon: Smile,
  },
];

const developmentPillars = [
  {
    area: 'Social & Emotional Comfort',
    summary: 'Building trust, expressing feelings with words, and making first friendships.',
  },
  {
    area: 'Language & Storytelling',
    summary: 'Growing vocabulary through rhymes, picture books, songs, and everyday conversation.',
  },
  {
    area: 'Physical & Motor Strength',
    summary: 'Developing both gross-motor movement and fine-motor finger control through play.',
  },
  {
    area: 'Cognitive Curiosity',
    summary: 'Observing patterns, sorting shapes, counting playfully, and solving simple puzzles.',
  },
];

export default function About() {
  return (
    <>
      <SEOHead
        title="About Us | Puffins Play School, Kotla Vihar"
        description="Learn about Puffins Play School in Kotla Vihar, New Delhi—our play-centred educational philosophy, draft vision and mission, and child development values."
      />

      {/* 1. Introduction */}
      <section className="bg-gradient-to-b from-sky-soft/45 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm font-bold text-sky">About Puffins Play School</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-navy leading-tight">
                A Nurturing Beginning for Curious Young Minds
              </h1>
              <p className="text-base sm:text-lg text-navy-muted leading-relaxed">
                Located at {schoolInfo.address.full}, Puffins Play School is a neighbourhood preschool focused on making early childhood warm, engaging, and joyful for families in Tilangpur Kotla and Kotla Vihar.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[2rem] border border-navy/10 bg-white p-3">
                <div className="aspect-4/3 overflow-hidden rounded-[1.5rem]">
                  <SafeImage
                    src="/src/assets/images/welcome_classroom_scene_1796464403474.jpg"
                    alt="Illustrative early childhood classroom at Puffins Play School"
                    fallbackTitle="Puffins Play School Classroom"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Vision & Mission (Clearly marked editable drafts) */}
      <section className="py-16 sm:py-20 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              kicker={schoolInfo.editorialDrafts.visionNote}
              title="Our Vision & Mission"
              description="The statements below serve as guiding editorial drafts prepared for school confirmation."
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-navy/10 bg-sunshine-soft/45 p-8">
              <p className="text-xs font-bold text-navy-muted">Our Vision · Draft for School Approval</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy">Vision</h2>
              <p className="mt-4 text-base text-navy leading-relaxed">
                {schoolInfo.editorialDrafts.vision}
              </p>
            </article>

            <article className="rounded-3xl border border-navy/10 bg-mint-soft/45 p-8">
              <p className="text-xs font-bold text-navy-muted">Our Mission · Draft for School Approval</p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy">Mission</h2>
              <p className="mt-4 text-base text-navy leading-relaxed">
                {schoolInfo.editorialDrafts.mission}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 4 & 5. Educational Philosophy & Importance of Early Childhood Learning */}
      <section className="py-16 sm:py-20 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              kicker="Our Educational Philosophy"
              title="Why the Earliest Years Matter So Deeply"
            />
            <p className="text-base text-navy-muted leading-relaxed">
              The first six years are when a child’s curiosity, language, emotional trust, and motor skills grow at an extraordinary pace. Rather than rushing young learners with rigid rote drills, meaningful early education surrounds them with rich sensory play, warm storytelling, movement, and encouragement.
            </p>
            <p className="text-base text-navy-muted leading-relaxed">
              When children enjoy coming to school, learning happens effortlessly—through sharing blocks, singing morning rhymes, sculpting clay, and asking endless questions about the world around them.
            </p>
          </div>

          {/* 6. Our Approach to Child Development */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {developmentPillars.map((item, idx) => (
              <div
                key={item.area}
                className="rounded-3xl border border-navy/10 bg-white p-6"
              >
                <p className="text-xs font-bold tabular-nums text-sky">0{idx + 1}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-navy">{item.area}</h3>
                <p className="mt-2 text-sm text-navy-muted leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Values We Encourage */}
      <section className="py-16 sm:py-20 bg-white border-y border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Character & Culture"
            title="Values We Encourage Every Day"
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {valuesList.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl border border-navy/10 bg-cream/60 p-7"
                >
                  <Icon className="h-6 w-6 text-coral" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-bold text-navy">{val.title}</h3>
                  <p className="mt-2 text-sm text-navy-muted leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8 & 9. Welcoming Message for Parents + Admissions CTA */}
      <section className="py-16 sm:py-24 bg-lavender-soft/35">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-5">
            <PuffinMascot pose="wave" size={96} />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
            A Warm Note for Parents
          </h2>
          <p className="mt-4 text-base sm:text-lg text-navy-muted leading-relaxed">
            Choosing your child’s first school is a heartfelt decision. We warmly invite parents to visit Puffins Play School in Kotla Vihar, meet our team in person, ask every question freely, and see how your child feels in the space before deciding.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-2xl bg-sunshine px-6 py-3.5 text-base font-bold text-navy hover:bg-amber-300 transition-colors"
            >
              <span>Enquire for Admission</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-navy/20 bg-white px-6 py-3.5 text-base font-bold text-navy hover:bg-cream-dark transition-colors"
            >
              <span>Schedule a Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
