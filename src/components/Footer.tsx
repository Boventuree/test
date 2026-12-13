import { Link } from 'react-router-dom';
import { Clock, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { clinic } from '@/data/clinic';
import { CallButton } from '@/components/CallButton';

export function Footer() {
  return (
    <footer className="mt-16 bg-primary-700 text-primary-100">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-lg font-semibold text-white">
            {clinic.name}
          </p>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-primary-200">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
            {clinic.rating} from {clinic.reviewCount} Google reviews
          </p>
          <p className="mt-3 text-sm leading-relaxed text-primary-200">
            Gentle, modern dental care in the heart of Talap, Kannur.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            Visit us
          </p>
          <p className="mt-3 flex gap-2 text-sm leading-relaxed text-primary-100">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-300" aria-hidden="true" />
            {clinic.address}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            Contact
          </p>
          <a
            href={clinic.phoneHref}
            className="mt-3 flex items-center gap-2 text-sm font-semibold text-white hover:text-mint-200"
          >
            <Phone className="h-4 w-4 text-primary-300" aria-hidden="true" />
            {clinic.phoneDisplay}
          </a>
          <div className="mt-2 flex items-center gap-2">
            <a
              href="tel:+918943401414"
              className="flex items-center gap-2 text-sm font-semibold text-white hover:text-mint-200"
            >
              <Phone className="h-4 w-4 text-primary-300" aria-hidden="true" />
              8943401414
            </a>
            <a
              href="https://wa.me/918943401414"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message us on WhatsApp"
              className="text-[#25D366] transition-colors hover:text-[#52df83]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2 flex items-center gap-2 text-sm text-primary-100">
            <Clock className="h-4 w-4 text-primary-300" aria-hidden="true" />
            {clinic.hours}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-300">
            Book by phone
          </p>
          <p className="mt-3 text-sm text-primary-200">
            Appointments are taken over the phone only.
          </p>
          <CallButton className="btn-primary mt-4" showNumber={false} />
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-2 pb-24 pt-5 text-xs text-primary-300 sm:flex-row sm:py-5">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/services" className="hover:text-white">Services</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
