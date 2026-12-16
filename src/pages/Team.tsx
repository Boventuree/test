import { UserRound } from 'lucide-react';
import { Page } from '@/components/Page';
import { CallButton } from '@/components/CallButton';
import { team } from '@/data/clinic';

export default function Team() {
  const [lead, ...rest] = team;
  return (
    <Page
      title="Our Team"
      description="Meet the dental team at Dr. Naveen's Dental Centre, Talap, Kannur — led by Dr. Naveen Kodoth. Gentle, experienced care for the whole family."
      eyebrow="Our team"
      heading="The people behind the smiles"
    >
      <section className="container-site py-14 sm:py-16">
        {/* Featured lead dentist */}
        <article className="reveal card grid overflow-hidden transition-all duration-300 hover:shadow-lift lg:grid-cols-2">
          {lead.image ? (
            <img
              src={lead.image}
              alt={`${lead.name}, ${lead.role}`}
              className="min-h-[280px] w-full bg-mint-100 object-cover object-top ring-1 ring-primary-100 lg:h-full"
              loading="eager"
            />
          ) : (
            <div
              className="flex min-h-[280px] items-center justify-center bg-mint-100"
              role="img"
              aria-label={`${lead.name} — photo placeholder`}
            >
              <span className="flex h-32 w-32 items-center justify-center rounded-full bg-primary-200 text-primary-700">
                <UserRound className="h-16 w-16" aria-hidden="true" />
              </span>
            </div>
          )}
          <div className="flex flex-col justify-center p-8 sm:p-10">
            <span className="section-tag self-start">{lead.role}</span>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-primary-700">
              {lead.name}
            </h2>
            <dl className="mt-5 space-y-3 text-sm">
              {lead.qualification && (
                <div className="flex gap-3">
                  <dt className="w-28 shrink-0 font-semibold text-primary-500">
                    Qualification
                  </dt>
                  <dd className="text-primary-700">{lead.qualification}</dd>
                </div>
              )}
              <div className="flex gap-3">
                <dt className="w-28 shrink-0 font-semibold text-primary-500">
                  Speciality
                </dt>
                <dd className="text-primary-700">{lead.speciality}</dd>
              </div>
            </dl>
            <p className="mt-3 text-sm font-semibold text-primary-700">
              35 Years of Experience
            </p>
            <p className="mt-5 leading-relaxed text-primary-700">
              {lead.name} leads the clinic with a calm, explain-everything
              approach — so you always understand your treatment and feel in
              control of it.
            </p>
            <CallButton className="btn-primary mt-7 self-start" label="Book with us" />
          </div>
        </article>

        {/* Placeholder team members */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {rest.map((member, i) => (
            <article key={i} className="reveal card overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              {member.image ? (
                <img
                  src={member.image}
                  alt={`${member.name}, ${member.role}`}
                  className="aspect-square w-full bg-mint-100 object-cover object-top"
                  loading="lazy"
                />
              ) : (
                <div
                  className="flex aspect-square w-full items-center justify-center bg-mint-100"
                  role="img"
                  aria-label={`${member.name} — photo placeholder`}
                >
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-200 text-primary-700">
                    <UserRound className="h-12 w-12" aria-hidden="true" />
                  </span>
                </div>
              )}
              <div className="p-5">
                <h3 className="font-bold text-primary-950">{member.name}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-primary-500">
                  {member.role}
                </p>
                <dl className="mt-3 space-y-1 text-sm text-primary-600">
                  {member.qualification && (
                    <div>
                      <dt className="sr-only">Qualification</dt>
                      <dd>{member.qualification}</dd>
                    </div>
                  )}
                  {member.speciality && (
                    <div>
                      <dt className="sr-only">Speciality</dt>
                      <dd>{member.speciality}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Page>
  );
}
