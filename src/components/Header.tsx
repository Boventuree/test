import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, Star, X } from 'lucide-react';
import { clinic } from '@/data/clinic';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/team', label: 'Our Team' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/results', label: 'Results' },
  { to: '/contact', label: 'Contact' },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center" aria-label={`${clinic.name} — home`}>
      <img
        src={`${import.meta.env.BASE_URL}clinic-logo.png`}
        alt="DND — Dr. Naveen Dental"
        className="h-12 w-44 object-cover object-center sm:h-14 sm:w-48"
        loading="eager"
      />
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-primary-100/80 bg-white/95 backdrop-blur-xl">
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-mint-100 text-primary-800'
                    : 'text-primary-700 hover:bg-mint-50 hover:text-primary-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={clinic.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-primary-500 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-primary-600 md:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {clinic.phoneDisplay}
          </a>
          <a
            href={clinic.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary-500 px-4 py-2.5 text-xs font-semibold text-white shadow-soft md:hidden"
            aria-label={`Call reception on ${clinic.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            Call Reception
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-200 text-primary-800 lg:hidden"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-primary-100 bg-white shadow-card lg:hidden" aria-label="Mobile navigation">
          <div className="container-site flex flex-col py-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-mint-100 text-primary-800' : 'text-primary-700'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={clinic.phoneHref}
              className="btn-primary mt-2"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </a>
            <p className="mt-3 flex items-center justify-center gap-1.5 pb-2 text-xs font-medium text-primary-600">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {clinic.rating} rated by patients on Google
            </p>
          </div>
        </nav>
      )}
    </header>
  );
}
