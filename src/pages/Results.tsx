import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';

const cases = ['Braces', 'Teeth whitening', 'Clear aligners'];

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

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((treatment) => (
            <article key={treatment} className="reveal card overflow-hidden p-4">
              <div className="grid grid-cols-2 gap-3">
                {(['Before', 'After'] as const).map((label) => (
                  <div key={label}>
                    <div
                      role="img"
                      aria-label={`Image placeholder - ${label.toLowerCase()}`}
                      className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-mint-100 px-2 text-center text-sm text-primary-600"
                    >
                      Image placeholder - {label.toLowerCase()}
                    </div>
                    <p className="mt-2 text-center text-sm font-semibold text-primary-700">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
              <h2 className="mt-4 text-center font-bold text-primary-950">
                {treatment}
              </h2>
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
