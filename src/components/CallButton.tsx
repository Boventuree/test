import { Phone } from 'lucide-react';
import { clinic } from '@/data/clinic';

/** Primary phone CTA — the site's only booking method. */
export function CallButton({
  className = 'btn-primary',
  label = 'Book Appointment',
  showNumber = true,
}: {
  className?: string;
  label?: string;
  showNumber?: boolean;
}) {
  return (
    <a href={clinic.phoneHref} className={className} aria-label={`Book an appointment by calling ${clinic.phoneDisplay}`}>
      <Phone className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
      {showNumber && (
        <span className="hidden font-normal opacity-90 sm:inline">
          · {clinic.phoneDisplay}
        </span>
      )}
    </a>
  );
}
