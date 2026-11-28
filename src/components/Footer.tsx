import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';
import { TREATMENTS } from '../data/treatments';

export function Footer() {
  return (
    <footer className="border-t border-[#26372E]/10 bg-[#EDEFE8] text-[#27312C]">
      {/* Architectural giant wordmark header inspired by Kensho */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#26372E]/10">
          <BrandLogo showTagline />
          <p className="max-w-md text-xs sm:text-sm leading-relaxed text-[#747B73]">
            Aurelle Dermatology &amp; Wellness is a fictional demonstration brand created by{' '}
            <span className="font-medium text-[#26372E]">Dynamix Networks</span> to showcase modern
            healthcare web architecture. Contact details and clinic profiles are placeholders.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="select-none py-6 sm:py-10 text-center font-serif text-[17vw] sm:text-[130px] lg:text-[170px] font-normal leading-[0.88] tracking-[0.06em] text-[#26372E]/10 uppercase overflow-hidden"
        >
          Aurelle
        </div>
      </div>

      {/* Crisp 4-column architectural grid */}
      <div className="border-t border-[#26372E]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#26372E]/10">
          {/* Column 1: Quick Links */}
          <div className="px-4 sm:px-6 lg:px-8 py-10">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#747B73] mb-5">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-[#71816C] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#71816C] transition-colors">About Us</Link></li>
              <li><Link to="/specialists" className="hover:text-[#71816C] transition-colors">Our Specialists</Link></li>
              <li><Link to="/gallery" className="hover:text-[#71816C] transition-colors">Clinic Gallery</Link></li>
              <li><Link to="/resources" className="hover:text-[#71816C] transition-colors">Patient Resources</Link></li>
              <li><Link to="/book-appointment" className="hover:text-[#71816C] transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          {/* Column 2: Treatment Categories */}
          <div className="px-4 sm:px-6 lg:px-8 py-10">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#747B73] mb-5">
              Areas of Care
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TREATMENTS.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link to={`/treatments/${t.slug}`} className="hover:text-[#71816C] transition-colors">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Demo Contact Placeholders */}
          <div className="px-4 sm:px-6 lg:px-8 py-10">
            <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#747B73] mb-5">
              Demo Contact
            </h3>
            <div className="space-y-3 text-sm text-[#27312C]">
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#747B73]">
                  Address Placeholder
                </span>
                140 Botanical Courtyard, Suite 2B
                <br />
                Demo Wellness District
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#747B73]">
                  Phone Placeholder
                </span>
                +91 00000 00000 (Demo)
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#747B73]">
                  Email Placeholder
                </span>
                hello@aurelle-demo.example
              </p>
            </div>
          </div>

          {/* Column 4: Hours & Social Placeholders */}
          <div className="px-4 sm:px-6 lg:px-8 py-10 flex flex-col justify-between">
            <div>
              <h3 className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#747B73] mb-5">
                Clinic Hours (Demo)
              </h3>
              <p className="text-sm leading-relaxed text-[#27312C]">
                Mon – Sat: 10:00 AM – 6:30 PM
                <br />
                Sunday: Closed
              </p>

              <div className="mt-6">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#747B73] mb-2">
                  Social Placeholders
                </span>
                <div className="flex items-center gap-3 text-xs font-medium tracking-[0.12em] uppercase text-[#26372E]">
                  <a href="#social-demo" onClick={(e) => e.preventDefault()} className="hover:text-[#71816C]">IG</a>
                  <span className="text-[#C7AE87]">|</span>
                  <a href="#social-demo" onClick={(e) => e.preventDefault()} className="hover:text-[#71816C]">IN</a>
                  <span className="text-[#C7AE87]">|</span>
                  <a href="#social-demo" onClick={(e) => e.preventDefault()} className="hover:text-[#71816C]">WA</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#26372E]/10 px-4 sm:px-6 lg:px-8 py-6">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#747B73]">
          <p>
            © {new Date().getFullYear()} Aurelle Dermatology &amp; Wellness — Fictional Portfolio Demo by Dynamix Networks.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#26372E] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#26372E] transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
