import { useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SectionHeading } from '../components/SectionHeading';
import { GalleryGrid } from '../components/GalleryGrid';
import { GalleryCategory, galleryCategories } from '../config/gallery';

export default function Gallery() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');

  const initialCategory: GalleryCategory = galleryCategories.includes(
    categoryParam as GalleryCategory
  )
    ? (categoryParam as GalleryCategory)
    : 'All';

  return (
    <>
      <SEOHead
        title="Photo Gallery | Puffins Play School, Kotla Vihar"
        description="Explore illustrative scenes of classrooms, activities, creative corners, and learning moments at Puffins Play School in Kotla Vihar, New Delhi."
      />

      <section className="bg-gradient-to-b from-sky-soft/40 to-cream py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Visual Gallery"
            title="Inside Our Creative World"
            description="Browse illustrative scenes across classrooms, art studios, music corners, and nature play. Click any card to inspect it in full-screen view."
          />

          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-navy/10 bg-white/90 p-4 text-xs sm:text-sm text-navy-muted max-w-3xl">
            <ShieldCheck className="h-5 w-5 shrink-0 text-mint mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="text-navy">Child Privacy & Authenticity Notice:</strong> Images currently displayed are clearly marked illustrative previews. Identifiable photographs of children are never published without explicit parental consent and school authorization.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryGrid initialCategory={initialCategory} showFilters />
        </div>
      </section>
    </>
  );
}
