import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { Page } from '@/components/Page';
import { gallery } from '@/data/clinic';

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? null : (i - 1 + gallery.length) % gallery.length
      ),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i + 1) % gallery.length)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [openIndex, close, prev, next]);

  const current = openIndex !== null ? gallery[openIndex] : null;

  return (
    <Page
      title="Gallery"
      description="A look inside Dr. Naveen's Dental Centre in Talap, Kannur — modern treatment rooms, sterilisation area and patient care spaces."
      eyebrow="Gallery"
      heading="Inside our clinic"
    >
      <section className="container-site py-14 sm:py-16">
        <p className="reveal mx-auto max-w-xl text-center leading-relaxed text-primary-700">
          A glimpse of the spaces where your care happens. Tap any photo to
          view it larger.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {gallery.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open photo: ${photo.label}`}
              className="reveal group relative overflow-hidden rounded-3xl border border-primary-100/80 bg-white shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:aspect-square"
                loading="lazy"
              />
              <span className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-primary-950/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="text-left text-xs font-semibold text-white">
                  {photo.label}
                </span>
                <Expand className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary-950/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.label}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close photo viewer"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[75vh] w-auto rounded-2xl shadow-lift"
            />
            <figcaption className="mt-3 text-center text-sm text-primary-200">
              {current.label}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </Page>
  );
}
