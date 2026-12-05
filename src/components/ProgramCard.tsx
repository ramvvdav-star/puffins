import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ProgramItem } from '../config/programs';
import { ProgramIllustration } from './ProgramIllustration';

interface ProgramCardProps {
  program: ProgramItem;
  index: number;
}

const surfaceMap = {
  sunshine: 'bg-sunshine-soft/45 border-amber-200/80',
  sky: 'bg-sky-soft/45 border-sky-200/80',
  coral: 'bg-coral-soft/45 border-rose-200/80',
  mint: 'bg-mint-soft/45 border-emerald-200/80',
  lavender: 'bg-lavender-soft/50 border-violet-200/80',
};

export function ProgramCard({ program, index }: ProgramCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className={`group flex flex-col justify-between rounded-3xl border p-6 transition-transform duration-200 hover:-translate-y-1 ${surfaceMap[program.theme]}`}
    >
      <div>
        <div className="overflow-hidden rounded-2xl bg-white/80 p-2">
          <ProgramIllustration illustrationKey={program.illustrationKey} className="w-full h-36" />
        </div>

        {/* Unboxed metadata kicker */}
        <p className="mt-5 text-xs font-bold text-navy-muted">
          <span>{program.suggestedAgeRange}</span>
          <span aria-hidden="true"> · </span>
          <span>For school confirmation</span>
        </p>

        <h3 className="mt-1.5 text-2xl font-bold text-navy">{program.name}</h3>
        <p className="mt-2 text-sm text-navy-muted leading-relaxed">{program.shortTagline}</p>

        <div className="mt-4 border-t border-navy/10 pt-4">
          <p className="text-xs font-bold text-navy mb-2">Key Focus & Activities</p>
          <ul className="space-y-1.5 text-sm text-navy-muted">
            {program.learningObjectives.slice(0, 2).map((obj) => (
              <li key={obj} className="leading-snug">
                • {obj}
              </li>
            ))}
            <li className="leading-snug text-navy font-medium">
              • {program.exampleActivities.slice(0, 2).join(', ')}
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-2 flex items-center justify-between gap-3">
        <Link
          to={`/programs#${program.slug}`}
          className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-sky transition-colors whitespace-nowrap"
        >
          <span>Learn More</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>

        <Link
          to={`/admissions?program=${encodeURIComponent(program.name)}`}
          className="text-xs font-bold text-navy-muted underline underline-offset-4 hover:text-navy whitespace-nowrap"
        >
          Enquire
        </Link>
      </div>
    </motion.article>
  );
}
