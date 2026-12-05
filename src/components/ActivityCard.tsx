import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ActivityCatalogItem } from '../config/activities';
import { SafeImage } from './SafeImage';

interface ActivityCardProps {
  activity: ActivityCatalogItem;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white transition-transform duration-200 hover:-translate-y-1">
      <div className="aspect-4/3 overflow-hidden bg-cream-dark">
        <SafeImage
          src={activity.image}
          alt={activity.imageAlt}
          fallbackTitle={activity.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <p className="text-xs font-bold text-sky">
            <span>{activity.category}</span>
            {activity.optionalDate ? (
              <>
                <span aria-hidden="true"> · </span>
                <span className="text-navy-muted">{activity.optionalDate}</span>
              </>
            ) : null}
          </p>
          <h3 className="mt-2 text-xl font-bold text-navy">{activity.title}</h3>
          <p className="mt-2 text-sm text-navy-muted leading-relaxed">{activity.description}</p>
        </div>

        <div className="mt-5 pt-3 border-t border-navy/10">
          <Link
            to={`/gallery?category=${encodeURIComponent(activity.galleryCategory)}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-sky transition-colors"
          >
            <span>View in Gallery</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
