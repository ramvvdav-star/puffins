import { useState } from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { ActivityCard } from '../components/ActivityCard';
import { PuffinMascot } from '../components/PuffinMascot';
import {
  activitiesCatalog,
  ActivityCategory,
  activityCategories,
  upcomingEvents,
} from '../config/activities';

export default function Activities() {
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory>('All');

  const filteredActivities =
    selectedCategory === 'All'
      ? activitiesCatalog
      : activitiesCatalog.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SEOHead
        title="Activities & Events | Puffins Play School, Kotla Vihar"
        description="Explore creative arts and crafts, music, storytelling, sensory play, indoor and outdoor activities, and seasonal celebrations at Puffins Play School."
      />

      <section className="bg-gradient-to-b from-coral-soft/40 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Everyday Experiences"
            title="Activities & Creative Celebrations"
            description="Filter by category to discover the kinds of joyful arts, stories, movement, and seasonal celebrations that bring early childhood learning to life."
          />

          <div
            role="tablist"
            aria-label="Filter activities by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {activityCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-navy text-cream'
                      : 'border border-navy/15 bg-white text-navy-muted hover:bg-cream-dark hover:text-navy'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredActivities.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events (Honest Editable Empty State) */}
      <section className="py-16 sm:py-20 bg-white border-t border-navy/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="School Calendar"
            title="Upcoming Events & Gatherings"
            className="mb-10"
          />

          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((evt) => (
                <article
                  key={evt.id}
                  className="rounded-3xl border border-navy/10 bg-cream/60 p-6"
                >
                  <p className="text-xs font-bold text-sky">
                    {evt.dateLabel} · {evt.category}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-navy">{evt.title}</h3>
                  <p className="mt-2 text-sm text-navy-muted leading-relaxed">{evt.summary}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-navy/10 bg-sunshine-soft/35 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-navy">
                  <Calendar className="h-4 w-4 text-coral" aria-hidden="true" />
                  <span>Upcoming Dates Awaiting School Confirmation</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-navy">
                  No Published Event Dates Yet
                </h3>
                <p className="text-sm sm:text-base text-navy-muted leading-relaxed">
                  Seasonal celebrations, parent meet-ups, and school event dates will be posted here as soon as Puffins Play School finalizes the term calendar. For current open-house or visiting dates, please connect with our school office.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-2.5 text-sm font-bold text-cream hover:bg-slate-800 transition-colors"
                  >
                    <span>Ask About Visiting Dates</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <PuffinMascot pose="backpack" size={108} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
