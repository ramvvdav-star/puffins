import { TestimonialItem } from '../config/schoolInfo';
import { PuffinMascot } from './PuffinMascot';

interface TestimonialCardProps {
  testimonial?: TestimonialItem;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  if (!testimonial) {
    return (
      <div className="rounded-3xl border border-navy/10 bg-white p-8 sm:p-10 text-center max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          <PuffinMascot pose="read" size={88} interactive />
        </div>
        <h3 className="font-display text-2xl font-bold text-navy">
          Your family's experience could be featured here.
        </h3>
        <p className="mt-3 text-base text-navy-muted leading-relaxed">
          We share parent reflections only after families have experienced our classrooms and given permission to publish their words. Real parent stories will appear here as they are shared with Puffins Play School.
        </p>
      </div>
    );
  }

  return (
    <blockquote className="rounded-3xl border border-navy/10 bg-white p-7 flex flex-col justify-between">
      <p className="text-base text-navy leading-relaxed">“{testimonial.quote}”</p>
      <footer className="mt-5 border-t border-navy/10 pt-4 text-sm">
        <p className="font-bold text-navy">{testimonial.parentName}</p>
        <p className="text-navy-muted">
          {testimonial.relation} · {testimonial.dateAdded}
        </p>
      </footer>
    </blockquote>
  );
}
