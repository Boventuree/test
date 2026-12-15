import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { clinic, images } from '@/data/clinic';

export default function About() {
  return (
    <Page
      title="About Us"
      description="Learn about Dr. Naveen's Dental Centre in Talap, Kannur — our gentle approach, hygiene standards and commitment to patient comfort. Dentist in Kannur."
      eyebrow="About us"
      heading="A calm, modern dental home in Talap"
    >
      <section className="container-site py-14 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal">
            <h2 className="h-section">Welcome to {clinic.name}</h2>
            <p className="mt-5 leading-relaxed text-primary-700">
              Our clinic was built around one simple idea: going to the dentist
              should feel easy. Located on the 2nd Floor of the Crown Plaza
              Building near the DCC Office in Talap, we serve families across
              Kannur with honest advice and unhurried appointments.
            </p>
            <p className="mt-4 leading-relaxed text-primary-700">
              {clinic.leadDentist} leads the clinic with a simple philosophy —
              listen first, explain clearly, and treat only what needs
              treating. You will always know what we recommend, why we
              recommend it, and what it involves before anything begins.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <CallButton />
              <Link to="/services" className="btn-outline">
                Our services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="reveal group relative">
            <div
              className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-primary-200 bg-primary-100/70"
              aria-hidden="true"
            />
            <img
              src={images.lounge}
              alt="Patient lounge at Dr. Naveen's Dental Centre"
              className="relative aspect-[4/5] w-full rounded-4xl object-cover object-[center_60%] shadow-card ring-1 ring-primary-100 transition-transform duration-500 group-hover:scale-[1.015]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="bg-mint-50 py-14 sm:py-16">
        <div className="container-site grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="reveal group order-2 lg:order-1">
            <img
              src={images.hygiene}
              alt="Sterilised instruments prepared on a clean tray"
              className="aspect-[4/3] w-full rounded-4xl object-cover shadow-card ring-1 ring-primary-100 transition-transform duration-500 group-hover:scale-[1.015]"
              loading="lazy"
            />
          </div>
          <div className="reveal order-1 lg:order-2">
            <span className="section-tag bg-white">Hygiene &amp; comfort</span>
            <h2 className="h-section mt-4">Clean tools, calm rooms, gentle hands</h2>
            <ul className="mt-6 space-y-5">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary-700 shadow-card">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-primary-950">Strict sterilisation</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-600">
                    Instruments are sterilised after every patient and
                    single-use items are disposed of safely. Cleanliness is
                    never rushed.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary-700 shadow-card">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-primary-950">Modern, tidy rooms</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-600">
                    Bright treatment rooms with modern equipment keep every
                    procedure precise and comfortable.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary-700 shadow-card">
                  <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-primary-950">Comfort comes first</h3>
                  <p className="mt-1 text-sm leading-relaxed text-primary-600">
                    Nervous patients are our speciality. We explain each step,
                    work gently and pause whenever you need us to.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container-site py-14 sm:py-16">
        <div className="reveal rounded-4xl bg-primary-700 px-8 py-12 text-center text-white sm:px-12">
          <h2 className="mx-auto max-w-xl font-display text-2xl font-semibold sm:text-3xl">
            Ready when you are
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-primary-200">
            Appointments are by phone only — ring us and we will find a time
            that suits you.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CallButton
              className="btn bg-white text-primary-900 hover:bg-mint-100"
              label="Call to book"
              showNumber={false}
            />
            <span className="text-sm text-primary-200">{clinic.hours}</span>
          </div>
        </div>
      </section>
    </Page>
  );
}
