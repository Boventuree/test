import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { miscIcons, serviceIcons } from '@/components/icons';
import {
  clinic,
  faqs,
  gallery,
  images,
  services,
  team,
  visitSteps,
  whyChooseUs,
} from '@/data/clinic';

function Hero() {
  return (
    <section className="relative overflow-hidden bg-mint-50">
      <div className="bg-geo absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-24 top-12 h-72 w-72 rounded-full border border-primary-200/60 bg-primary-100/30 sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <div className="container-site relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-16">
        <div className="reveal">
          <span className="section-tag bg-white/80">Dental clinic in Talap, Kannur</span>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-primary-700 sm:text-5xl lg:text-[4.25rem]">
            Gentle, modern dental care in Kannur
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-primary-700 sm:text-lg">
            From routine check-ups to straightening smiles,{' '}
            {clinic.leadDentist} and the team make every visit calm, clear and
            comfortable.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CallButton />
            <Link to="/services" className="btn-outline">
              Explore services
            </Link>
          </div>

          <a
            href="https://www.google.com/search?q=Dr.+Naveen%27s+Dental+Centre+Talap+Kannur"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-card transition-shadow hover:shadow-lift"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint-100">
              <Star className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden="true" />
            </span>
            <span className="text-sm">
              <span className="block font-bold text-primary-950">
                {clinic.rating} rating on Google
              </span>
              <span className="block text-primary-600">
                from {clinic.reviewCount} reviews
              </span>
            </span>
          </a>
        </div>

        <div className="reveal group relative">
          <div
            className="absolute -right-4 -top-4 h-24 w-24 rounded-full border border-primary-200 bg-primary-100/70 sm:h-32 sm:w-32"
            aria-hidden="true"
          />
          <img
            src={images.hero}
            alt="Dental treatment room at Dr. Naveen's Dental Centre"
            className="relative aspect-[4/3] w-full rounded-4xl object-cover object-center shadow-lift ring-1 ring-primary-100 transition-transform duration-500 group-hover:scale-[1.015]"
            loading="eager"
          />
          <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-lift">
            <Clock className="h-5 w-5 text-primary-700" aria-hidden="true" />
            <span className="text-sm font-semibold text-primary-900">
              {clinic.hours}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ShortAbout() {
  return (
    <section className="container-site py-16 sm:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="reveal group relative order-2 lg:order-1">
          <div
            className="absolute -left-5 -top-5 h-28 w-28 rounded-full border border-primary-200 bg-primary-100/70"
            aria-hidden="true"
          />
          <img
            src={images.about}
            alt="Dental equipment ready for a procedure"
            className="relative aspect-[4/3] w-full rounded-4xl object-cover shadow-card ring-1 ring-primary-100 transition-transform duration-500 group-hover:scale-[1.015]"
            loading="lazy"
          />
        </div>
        <div className="reveal order-1 lg:order-2">
          <span className="section-tag">About the clinic</span>
          <h2 className="h-section mt-4">Care centred on your comfort</h2>
          <p className="mt-4 leading-relaxed text-primary-700">
            {clinic.name} is a friendly neighbourhood dental practice in Talap,
            Kannur. We combine modern equipment with a gentle touch, so whether
            you are here for a routine cleaning or a full treatment plan, you
            always know what is happening and why.
          </p>
          <p className="mt-3 leading-relaxed text-primary-700">
            Every mouth is different. We listen first, explain your options in
            plain language, and let you decide the pace of your care.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900"
          >
            Learn more about us
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedServices() {
  const featured = services.filter((s) => s.featured);
  return (
    <section className="bg-mint-50 py-16 sm:py-20">
      <div className="container-site">
        <div className="reveal mx-auto max-w-xl text-center">
          <span className="section-tag bg-white">What we do</span>
          <h2 className="h-section mt-4">Featured services</h2>
          <p className="mt-3 text-primary-700">
            Everyday dentistry done well, with modern options for the whole
            family.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => {
            const Icon = serviceIcons[service.icon];
            return (
              <article
                key={service.name}
                className="reveal card group flex min-h-[250px] flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint-100 text-primary-500 transition-colors group-hover:bg-primary-500 group-hover:text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary-950">
                  {service.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-primary-600">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="reveal mt-9 text-center">
          <Link to="/services" className="btn-outline">
            View all services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="container-site py-16 sm:py-20">
      <div className="reveal mx-auto max-w-xl text-center">
        <span className="section-tag">Why choose us</span>
        <h2 className="h-section mt-4">Dentistry you can feel calm about</h2>
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {whyChooseUs.map((item) => {
          const Icon = miscIcons[item.icon];
          return (
            <article key={item.title} className="reveal card min-h-[210px] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-beige-100 text-primary-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-bold text-primary-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-600">
                {item.text}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function VisitSteps() {
  return (
    <section className="relative overflow-hidden bg-primary-700 py-16 text-white sm:py-20">
      <div className="bg-geo-light absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary-800/60"
        aria-hidden="true"
      />
      <div className="container-site relative">
        <div className="reveal mx-auto max-w-xl text-center">
          <span className="section-tag bg-white/10 text-mint-200">
            Your first visit
          </span>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
            How a visit works
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visitSteps.map((step, i) => (
            <li key={step.step} className="reveal relative text-center">
              {i < visitSteps.length - 1 && (
                <span
                  className="absolute left-[calc(50%+2.75rem)] top-7 hidden h-px w-[calc(100%-5.5rem)] bg-primary-300/70 lg:block"
                  aria-hidden="true"
                />
              )}
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-mint-300 bg-primary-800 font-display text-xl font-semibold text-mint-200">
                {step.step}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-primary-200">
                {step.text}
              </p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-12 text-center">
          <CallButton
            className="btn bg-white text-primary-900 hover:bg-mint-100"
            label="Start with a call"
            showNumber={false}
          />
        </div>
      </div>
    </section>
  );
}

function TeamPreview() {
  const preview = team.slice(0, 3);
  return (
    <section className="container-site py-16 sm:py-20">
      <div className="reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="section-tag">Meet the team</span>
          <h2 className="h-section mt-4">The people behind the smiles</h2>
        </div>
        <Link
          to="/team"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900"
        >
          View full team
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {preview.map((member) => (
          <article key={member.name + member.role} className="reveal card group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
            {member.image ? (
              <img
                src={member.image}
                alt={`${member.name}, ${member.role}`}
                className="aspect-[4/3] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-mint-100">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-200 text-3xl font-bold text-primary-700">
                  ?
                </span>
              </div>
            )}
            <div className="p-5">
              <h3 className="font-bold text-primary-950">{member.name}</h3>
              <p className="text-sm text-primary-600">{member.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function GalleryPreview() {
  const preview = gallery.slice(0, 4);
  return (
    <section className="bg-mint-50 py-16 sm:py-20">
      <div className="container-site">
        <div className="reveal flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-tag bg-white">Gallery</span>
            <h2 className="h-section mt-4">Inside the clinic</h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-700 hover:text-primary-900"
          >
            View full gallery
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {preview.map((photo, i) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              className={`reveal aspect-square w-full rounded-3xl object-cover shadow-card transition-transform duration-300 hover:scale-[1.03] ${
                i % 2 === 1 ? 'sm:translate-y-4' : ''
              }`}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="container-site py-16 sm:py-20">
      <div className="reveal mx-auto max-w-xl text-center">
        <span className="section-tag">FAQ</span>
        <h2 className="h-section mt-4">Common questions</h2>
      </div>

      <div className="reveal mx-auto mt-10 max-w-3xl divide-y divide-primary-100 rounded-3xl border border-primary-100 bg-white shadow-card">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-primary-950 hover:text-primary-700"
              >
                {faq.q}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-primary-500 transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-panel-${i}`}
                hidden={!isOpen}
                className="px-6 pb-5 text-sm leading-relaxed text-primary-700"
              >
                {faq.a}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MapContactStrip() {
  return (
    <section className="container-site pb-20">
      <div className="reveal grid overflow-hidden rounded-4xl shadow-card lg:grid-cols-2">
        <div className="bg-primary-700 p-8 text-white sm:p-10">
          <span className="section-tag bg-white/10 text-mint-200">
            Find us
          </span>
          <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">
            Visit the clinic
          </h2>
          <ul className="mt-6 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-mint-300" aria-hidden="true" />
              <span className="leading-relaxed text-primary-100">
                {clinic.address}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="h-5 w-5 shrink-0 text-mint-300" aria-hidden="true" />
              <a href={clinic.phoneHref} className="font-semibold hover:text-mint-200">
                {clinic.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="h-5 w-5 shrink-0 text-mint-300" aria-hidden="true" />
              <span className="text-primary-100">{clinic.hours}</span>
            </li>
          </ul>
          <CallButton className="btn-primary mt-8" label="Call to book" showNumber={false} />
        </div>
        <div className="min-h-[280px]">
          <iframe
            title={`Map to ${clinic.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`}
            className="h-full min-h-[280px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Page
      title="Dentist in Kannur"
      heading="Your Smile in Expert Hands"
      subheading="35+ Years of Caring for Kannur"
      description="Dr. Naveen's Dental Centre in Talap, Kannur offers gentle, modern dental care — check-ups, cleaning, root canals, braces, implants and more. Rated 4.7 on Google. Call to book."
    >
      <Hero />
      <ShortAbout />
      <FeaturedServices />
      <WhyChooseUs />
      <VisitSteps />
      <TeamPreview />
      <GalleryPreview />
      <FaqAccordion />
      <MapContactStrip />
    </Page>
  );
}
