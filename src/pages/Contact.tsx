import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { clinic } from '@/data/clinic';

const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  clinic.mapQuery
)}`;

export default function Contact() {
  return (
    <Page
      title="Contact Us"
      description="Contact Dr. Naveen's Dental Centre, 2nd Floor Crown Plaza Building, near DCC Office, Talap, Kannur. Call 0497 276 6721. Mon–Sat, closes 7 PM."
      eyebrow="Contact"
      heading="Call us, or drop by"
    >
      <section className="container-site py-14 sm:py-16">
        <p className="reveal mx-auto max-w-xl text-center leading-relaxed text-primary-700">
          Appointments are by phone only — no forms, no waiting for a reply.
          Reception will find a time that suits you.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <a
            href={clinic.phoneHref}
            className="reveal card group p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint-100 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-bold text-primary-950">Phone</h2>
            <p className="mt-1 text-sm font-semibold text-primary-700">
              {clinic.phoneDisplay}
            </p>
            <p className="mt-1 text-xs text-primary-500">Tap to call reception</p>
          </a>

          <div className="reveal card p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint-100 text-primary-700">
              <MapPin className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-bold text-primary-950">Address</h2>
            <p className="mt-1 text-sm leading-relaxed text-primary-600">
              {clinic.address}
            </p>
          </div>

          <div className="reveal card p-6 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint-100 text-primary-700">
              <Clock className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-bold text-primary-950">Hours</h2>
            <p className="mt-1 text-sm font-semibold text-primary-700">
              {clinic.hours}
            </p>
            <p className="mt-1 text-xs text-primary-500">Sunday closed</p>
          </div>
        </div>
      </section>

      <section className="container-site pb-20">
        <div className="reveal overflow-hidden rounded-4xl shadow-card">
          <iframe
            title={`Map showing ${clinic.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(clinic.mapQuery)}&output=embed`}
            className="h-[360px] w-full border-0 sm:h-[440px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="flex flex-col items-center justify-between gap-4 bg-primary-700 px-6 py-6 text-white sm:flex-row sm:px-10">
            <div className="text-center sm:text-left">
              <p className="font-display text-lg font-semibold">
                {clinic.name}
              </p>
              <p className="mt-1 flex items-center justify-center gap-2 text-sm text-primary-200 sm:justify-start">
                <MapPin className="h-4 w-4 shrink-0 text-mint-300" aria-hidden="true" />
                {clinic.address}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-white text-primary-900 hover:bg-mint-100"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
              <CallButton
                className="btn border border-white/30 bg-transparent text-white hover:bg-white/10"
                label="Call to book"
                showNumber={false}
              />
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
