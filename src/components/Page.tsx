import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FloatingCallButton } from '@/components/FloatingCallButton';
import { useReveal } from '@/hooks/useReveal';
import { usePageMeta } from '@/hooks/usePageMeta';

/** Page shell: header, footer, floating call button, reveal-on-scroll, meta. */
export function Page({
  title,
  description,
  heading,
  subheading,
  eyebrow,
  children,
  showHero = true,
}: {
  title: string;
  description: string;
  heading?: string;
  subheading?: string;
  eyebrow?: string;
  children: React.ReactNode;
  showHero?: boolean;
}) {
  const revealRef = useReveal();
  usePageMeta(title, description);

  return (
    <div ref={revealRef} className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {showHero && (
          <div className="relative overflow-hidden bg-mint-50">
            <div className="bg-geo absolute inset-0" aria-hidden="true" />
            <div
              className="absolute -right-24 -top-28 h-72 w-72 rounded-full border border-primary-200/60 bg-primary-100/30 sm:h-96 sm:w-96"
              aria-hidden="true"
            />
            <div
              className="absolute -left-16 bottom-0 h-36 w-36 rounded-full bg-beige-100/70"
              aria-hidden="true"
            />
            <div className="container-site relative py-10 sm:py-14 lg:py-16">
              {eyebrow && (
                <span className="section-tag bg-white/80">{eyebrow}</span>
              )}
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-[1.12] tracking-[-0.02em] text-primary-700 sm:text-5xl">
                {heading ?? title}
              </h1>
              {subheading && (
                <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-primary-700 sm:text-lg">
                  {subheading}
                </p>
              )}
            </div>
          </div>
        )}
        {children}
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
