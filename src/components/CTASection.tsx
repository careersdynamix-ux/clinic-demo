import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from './Reveal';

interface CTASectionProps {
  title?: string;
  subtitle?: string;
}

export function CTASection({
  title = 'Your next step towards informed skin and hair care.',
  subtitle = 'Explore how a modern dermatology and wellness clinic welcomes patients—designed as a portfolio demonstration by Dynamix Networks.'
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#26372E] py-20 sm:py-28 text-[#F7F6F1]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full border border-[#C7AE87]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-10 h-96 w-96 rounded-full bg-[#71816C]/20 blur-3xl"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#C7AE87]">
            Begin Your Conversation
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-[54px] font-normal leading-[1.12] text-[#F7F6F1]">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#E6DED1]/85">
            {subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/book-appointment"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F7F6F1] pl-6 pr-2.5 py-2.5 text-sm font-medium text-[#26372E] transition-all duration-300 hover:bg-[#E6DED1]"
            >
              <span>Book a Consultation</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#26372E] text-[#F7F6F1] transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#E6DED1]/35 px-6 py-3 text-sm font-medium text-[#F7F6F1] transition-colors duration-300 hover:border-[#F7F6F1] hover:bg-white/10"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
