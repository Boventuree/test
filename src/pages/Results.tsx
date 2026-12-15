import { useRef, useState } from 'react';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';

const cases = [
  {
    before: `${import.meta.env.BASE_URL}results-images/pair1_before_cropped.jpg`,
    after: `${import.meta.env.BASE_URL}results-images/pair1_after_cropped.jpg`,
    title: 'Tooth Mimic Restoration',
  },
  {
    before: `${import.meta.env.BASE_URL}results-images/pair2_before_cropped.jpg`,
    after: `${import.meta.env.BASE_URL}results-images/pair2_after_cropped.jpg`,
  },
  {
    before: `${import.meta.env.BASE_URL}results-images/pair3_before_cropped.jpg`,
    after: `${import.meta.env.BASE_URL}results-images/pair3_after_cropped.jpg`,
  },
  {
    before: `${import.meta.env.BASE_URL}results-images/pair4_before_cropped.jpg`,
    after: `${import.meta.env.BASE_URL}results-images/pair4_after_cropped.jpg`,
    aspectClass: 'aspect-[900/438]',
  },
];

function BeforeAfterSlider({
  before,
  after,
  title,
  index,
  aspectClass,
}: {
  before: string;
  after: string;
  title?: string;
  index: number;
  aspectClass?: string;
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
        aria-label={`${title ?? `Smile result ${index + 1}`} before and after comparison`}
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
        className={`relative ${aspectClass ?? 'aspect-[4/3]'} touch-none select-none overflow-hidden rounded-3xl border border-primary-100 bg-mint-100 shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2`}
      >
        <img
          src={after}
          alt="After"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <img
          src={before}
          alt="Before"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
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
      {title && (
        <figcaption className="mt-3 text-center font-semibold text-primary-950">
          {title}
        </figcaption>
      )}
    </figure>
  );
}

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

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {cases.map((result, index) => (
            <div className="reveal" key={result.before}>
              <BeforeAfterSlider {...result} index={index} />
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
