import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { serviceIcons } from '@/components/icons';
import { clinic, services } from '@/data/clinic';

export default function Services() {
  return (
    <Page
      title="Dental Services"
      description="Dental services in Kannur: check-ups, cleaning, fillings, root canals, braces, clear aligners, implants, crowns, whitening, extractions, pediatric dentistry, digital scanning and laser dentistry."
      eyebrow="Our services"
      heading="Complete dental care under one roof"
    >
      <section className="container-site py-14 sm:py-16">
        <p className="reveal mx-auto max-w-2xl text-center leading-relaxed text-primary-700">
          From a child's first check-up to full smile restoration, every
          treatment at {clinic.name} starts with a clear explanation and a
          gentle touch. Not sure what you need? Call us and we will guide you.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.name}
                className={`reveal card group flex min-h-[280px] flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lift `}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-4 text-lg font-bold text-primary-950">
                  {service.name}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-primary-600">
                  {service.description}
                </p>
                <a
                  href={clinic.phoneHref}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:text-primary-900"
                >
                  Call to book
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container-site pb-20">
        <div className="reveal rounded-4xl border border-primary-200/70 bg-mint-100 px-8 py-10 text-center sm:px-12">
          <h2 className="font-display text-2xl font-semibold text-primary-950">
            Not sure which treatment you need?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-primary-700">
            Describe your symptoms over the phone and reception will book you
            with the right dentist at the right time.
          </p>
          <CallButton className="btn-primary mt-6" label="Call the reception" />
        </div>
      </section>
    </Page>
  );
}
