import { useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { resultCategories, type ResultPair } from '@/data/results';

const imageUrl = (filename: string) =>
  `${import.meta.env.BASE_URL}results-images/${filename}?v=20261216-1`;

function BeforeAfterSlider({
  pair,
  categoryName,
  index,
}: {
  pair: ResultPair;
  categoryName: string;
  index: number;
}) {
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    const bounds = sliderRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPosition(Math.min(100, Math.max(0, ((clientX - bounds.left) / bounds.width) * 100)));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 2;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setPosition((value) => Math.max(0, value - step));
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setPosition((value) => Math.min(100, value + step));
    } else if (event.key === 'Home') {
      event.preventDefault();
      setPosition(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      setPosition(100);
    }
  };

  return (
    <figure>
      <div
        ref={sliderRef}
        role="slider"
        tabIndex={0}
        aria-label={`${categoryName}, case ${index + 1}, before and after comparison`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`Before visible ${Math.round(position)} percent`}
        onKeyDown={handleKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          updatePosition(event.clientX);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            updatePosition(event.clientX);
          }
        }}
        onPointerUp={(event) => event.currentTarget.releasePointerCapture(event.pointerId)}
        onPointerCancel={(event) => event.currentTarget.releasePointerCapture(event.pointerId)}
        className="relative aspect-[16/9] touch-none select-none overflow-hidden rounded-3xl border border-primary-100 bg-mint-100 shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
      >
        <img
          src={imageUrl(pair.after)}
          alt="After"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
        />
        <img
          src={imageUrl(pair.before)}
          alt="Before"
          draggable={false}
          className="absolute inset-0 h-full w-full object-contain"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-primary-950/75 px-3 py-1 text-xs font-semibold text-white">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-primary-950/75 px-3 py-1 text-xs font-semibold text-white">
          After
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow"
          style={{ left: `${position}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-white shadow-lift">
            <span className="h-5 w-1 rounded-full bg-primary-500" />
          </span>
        </span>
      </div>
    </figure>
  );
}

const visibleCategories = resultCategories.filter(
  (category) => !category.hidden && category.pairs.length > 0,
);

export default function Results() {
  return (
    <Page
      title="Before & After Results"
      description="Explore before and after dental treatment results at Dr. Naveen's Dental Centre."
      eyebrow="Results"
      heading="Before & After Results"
    >
      <section className="container-site py-14 sm:py-16">
        <p className="reveal mx-auto max-w-xl text-center leading-relaxed text-primary-700">
          See how personalized dental care can help create a confident smile.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <article
              className="reveal rounded-3xl border border-primary-100 bg-white p-5 shadow-card sm:p-6"
              key={category.slug}
            >
              <h2 className="mb-4 text-center font-display text-xl font-semibold text-primary-950 sm:text-2xl">
                {category.name}
              </h2>
              <BeforeAfterSlider
                pair={category.pairs[0]}
                categoryName={category.name}
                index={0}
              />
              {category.pairs.length > 1 && (
                <Link
                  className="btn-primary mx-auto mt-5 w-fit"
                  to={`/results/${category.slug}`}
                >
                  View more results
                </Link>
              )}
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CallButton className="btn-primary" label="Call to book" />
        </div>
      </section>
    </Page>
  );
}

export function ResultCategoryPage() {
  const { slug } = useParams();
  const category = resultCategories.find(
    (item) => item.slug === slug && !item.hidden && item.pairs.length > 0,
  );

  if (!category) return <Navigate to="/results" replace />;

  return (
    <Page
      title={`${category.name} | Results`}
      description={`Before and after results in the ${category.name} category.`}
      eyebrow="Results"
      heading={category.name}
    >
      <section className="container-site py-14 sm:py-16">
        <Link
          className="mb-8 inline-flex items-center gap-2 font-semibold text-primary-700 transition-colors hover:text-primary-900"
          to="/results"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Results
        </Link>

        <div className="grid gap-8 md:grid-cols-2">
          {category.pairs.map((pair, index) => (
            <div className="reveal" key={pair.before}>
              <BeforeAfterSlider
                pair={pair}
                categoryName={category.name}
                index={index}
              />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <CallButton className="btn-primary" label="Call to book" />
        </div>
      </section>
    </Page>
  );
}
