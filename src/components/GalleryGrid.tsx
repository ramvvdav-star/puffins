import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GalleryCategory, galleryCategories, GalleryItem, galleryItems } from '../config/gallery';
import { SafeImage } from './SafeImage';

interface GalleryGridProps {
  initialCategory?: GalleryCategory;
  limit?: number;
  showFilters?: boolean;
}

export function GalleryGrid({
  initialCategory = 'All',
  limit,
  showFilters = true,
}: GalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const filteredItems = useMemo<GalleryItem[]>(() => {
    const base =
      selectedCategory === 'All'
        ? galleryItems
        : galleryItems.filter((item) => item.category === selectedCategory);
    return typeof limit === 'number' ? base.slice(0, limit) : base;
  }, [selectedCategory, limit]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {galleryCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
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
      )}

      {filteredItems.length === 0 ? (
        <div className="rounded-3xl border border-navy/10 bg-white p-10 text-center">
          <p className="font-display text-xl font-bold text-navy">
            No items in this category yet
          </p>
          <p className="mt-2 text-sm text-navy-muted">
            Select another category above to explore more illustrative scenes.
          </p>
        </div>
      ) : (
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              layout={!prefersReducedMotion}
              className="break-inside-avoid overflow-hidden rounded-3xl border border-navy/10 bg-white"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open full view for ${item.title}`}
                className="group relative block w-full text-left overflow-hidden focus-visible:ring-2 focus-visible:ring-sky"
              >
                <div
                  className={
                    item.aspect === 'tall'
                      ? 'aspect-3/4'
                      : item.aspect === 'square'
                        ? 'aspect-square'
                        : 'aspect-16/10'
                  }
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/75 via-navy/15 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-end justify-between p-5">
                  <div className="text-left">
                    <p className="text-xs font-bold text-sunshine">{item.category}</p>
                    <p className="font-display text-base font-bold text-white">{item.title}</p>
                  </div>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/90 text-navy">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </button>

              <figcaption className="p-4">
                <p className="text-xs font-bold text-sky">
                  {item.category}
                  {item.isIllustrativePreview ? ' · Illustrative preview' : ''}
                </p>
                <p className="mt-1 font-display text-base font-bold text-navy">{item.title}</p>
                <p className="mt-1 text-xs text-navy-muted leading-relaxed">{item.caption}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      )}

      {/* Full-Screen Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/90 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-cream shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
                <div>
                  <p className="text-xs font-bold text-sky">
                    {activeItem.category}
                    {activeItem.isIllustrativePreview ? ' · Illustrative preview' : ''}
                  </p>
                  <h3 className="font-display text-lg font-bold text-navy">{activeItem.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close image viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/15 bg-white text-navy hover:bg-cream-dark"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative bg-navy/5 aspect-16/10 max-h-[65vh] w-full flex items-center justify-center overflow-hidden">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  fallbackTitle={activeItem.title}
                  className="h-full w-full object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous gallery item"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy shadow-md hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next gallery item"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy shadow-md hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 text-sm text-navy-muted">
                <p>{activeItem.caption}</p>
                <span className="text-xs font-bold tabular-nums text-navy">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
