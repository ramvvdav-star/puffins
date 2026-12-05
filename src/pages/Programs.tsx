import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { ProgramIllustration } from '../components/ProgramIllustration';
import { programsData } from '../config/programs';

const badgeBgMap = {
  sunshine: 'bg-sunshine-soft/45',
  sky: 'bg-sky-soft/45',
  coral: 'bg-coral-soft/45',
  mint: 'bg-mint-soft/45',
  lavender: 'bg-lavender-soft/50',
};

export default function Programs() {
  return (
    <>
      <SEOHead
        title="Programs | Playgroup, Pre-Nursery, Nursery, Kindergarten & Daycare"
        description="Explore proposed early childhood programs at Puffins Play School in Kotla Vihar, New Delhi—Playgroup, Pre-Nursery, Nursery, Kindergarten, and Daycare."
      />

      {/* Intro Header */}
      <section className="bg-gradient-to-b from-sunshine-soft/40 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Proposed Early Learning Programs"
            title="Thoughtful Stages for Every Early Milestone"
            description="Below are proposed program categories designed to match how children grow from toddlerhood through kindergarten readiness. Suggested age ranges and current seat availability should be confirmed directly with the school."
          />

          {/* Quick Jump Links */}
          <div className="mt-8 flex flex-wrap gap-2">
            {programsData.map((program) => (
              <a
                key={program.id}
                href={`#${program.slug}`}
                className="rounded-xl border border-navy/15 bg-white px-4 py-2 text-sm font-bold text-navy hover:bg-sunshine-soft transition-colors whitespace-nowrap"
              >
                {program.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Program Sections */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {programsData.map((program, idx) => (
            <article
              key={program.id}
              id={program.slug}
              className="scroll-mt-24 overflow-hidden rounded-[2rem] border border-navy/10 bg-white"
            >
              <div className={`p-6 sm:p-10 border-b border-navy/10 ${badgeBgMap[program.theme]}`}>
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
                  <div className="lg:col-span-7 space-y-3">
                    <p className="text-xs font-bold text-navy-muted">
                      0{idx + 1} · {program.suggestedAgeRange} · For school confirmation
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy">
                      {program.name}
                    </h2>
                    <p className="text-base sm:text-lg text-navy font-medium">
                      {program.shortTagline}
                    </p>
                    <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
                      {program.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-white/85 p-3 border border-navy/10">
                      <ProgramIllustration
                        illustrationKey={program.illustrationKey}
                        className="w-full h-44"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                {/* 5 Developmental Domains */}
                <div>
                  <h3 className="font-display text-xl font-bold text-navy mb-4">
                    Whole-Child Development Areas
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {(
                      [
                        ['Cognitive', program.developmentAreas.cognitive],
                        ['Language', program.developmentAreas.language],
                        ['Motor Skills', program.developmentAreas.motor],
                        ['Social', program.developmentAreas.social],
                        ['Creative', program.developmentAreas.creative],
                      ] as const
                    ).map(([label, text]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-navy/10 bg-cream/55 p-4"
                      >
                        <p className="font-display text-sm font-bold text-navy">{label}</p>
                        <p className="mt-1.5 text-xs sm:text-sm text-navy-muted leading-relaxed">
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Objectives & Example Activities */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 pt-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy mb-3">
                      Learning Objectives
                    </h3>
                    <ul className="space-y-2.5 text-sm text-navy-muted">
                      {program.learningObjectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2.5">
                          <Check className="h-4 w-4 shrink-0 text-mint mt-0.5" aria-hidden="true" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-navy mb-3">
                      Example Daily Activities
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-navy">
                      {program.exampleActivities.map((act) => (
                        <li
                          key={act}
                          className="rounded-xl border border-navy/10 bg-cream/60 px-3.5 py-2.5 font-medium"
                        >
                          {act}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-navy/10 pt-6">
                  <p className="text-xs sm:text-sm text-navy-muted max-w-2xl">
                    <strong className="text-navy">Parent Note:</strong> {program.parentInfo}
                  </p>
                  <Link
                    to={`/admissions?program=${encodeURIComponent(program.name)}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-sunshine px-5 py-3 text-sm font-bold text-navy hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Enquire for {program.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Program Comparison Table */}
      <section className="py-16 sm:py-24 bg-white border-t border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="At a Glance"
            title="Program Comparison Guide"
            description="Compare the primary focus of each proposed stage. Final age eligibility and timings are confirmed by Puffins Play School."
            className="mb-8"
          />

          <div className="overflow-x-auto rounded-3xl border border-navy/10">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-cream-dark/70 border-b border-navy/10 text-navy">
                  <th className="p-4 font-display font-bold">Program</th>
                  <th className="p-4 font-display font-bold">Suggested Age (To Confirm)</th>
                  <th className="p-4 font-display font-bold">Primary Focus</th>
                  <th className="p-4 font-display font-bold">Sample Experience</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10 bg-white">
                {programsData.map((p) => (
                  <tr key={p.id} className="hover:bg-cream/50 transition-colors">
                    <td className="p-4 font-display font-bold text-navy">{p.name}</td>
                    <td className="p-4 text-navy-muted tabular-nums">{p.suggestedAgeRange}</td>
                    <td className="p-4 text-navy-muted">{p.shortTagline}</td>
                    <td className="p-4 text-navy">{p.exampleActivities[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
