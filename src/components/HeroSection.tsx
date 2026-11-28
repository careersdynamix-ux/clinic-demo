import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F6F1] pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle floating circular decorative elements */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#EDEFE8] opacity-80 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-[42%] h-56 w-56 rounded-full border border-[#C7AE87]/35"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative z-10"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#71816C]">
              DERMATOLOGY · SKIN · HAIR · WELLNESS
            </p>

            <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-[62px] font-normal leading-[1.06] text-[#26372E]">
              Care that brings out your{' '}
              <span className="italic font-normal text-[#71816C]">natural</span> confidence.
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#747B73]">
              Discover a thoughtful approach to skin and hair wellness, where personalized attention
              meets modern dermatological care.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book-appointment"
                className="group inline-flex items-center gap-3 rounded-full bg-[#26372E] pl-6 pr-2.5 py-2.5 text-sm font-medium text-[#F7F6F1] transition-all duration-300 hover:bg-[#71816C]"
              >
                <span>Book a Consultation</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F6F1] text-[#26372E] transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 rounded-full border border-[#26372E]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#26372E] transition-colors duration-300 hover:border-[#26372E] hover:bg-[#EDEFE8]"
              >
                Explore Treatments
              </Link>
            </div>

            <p className="mt-7 text-xs sm:text-[13px] tracking-[0.04em] text-[#747B73] flex items-center gap-2.5">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#C7AE87]" />
              Personalized care. Informed choices. A welcoming experience.
            </p>
          </motion.div>

          {/* Right Asymmetric Image + Floating Spatial Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            {/* Layered architectural backdrop frame */}
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -right-5 h-full w-full rounded-[28px] border border-[#C7AE87]/45 bg-[#EDEFE8]/60"
              />

              <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#EDEFE8] shadow-[0_30px_70px_-25px_rgba(38,55,46,0.22)] aspect-[4/4.6] sm:aspect-[4/4.3]">
                <img
                  src="/images/hero-clinic.jpg"
                  alt="Sunlit architectural dermatology and wellness clinic lounge with travertine stone and linen seating"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-103"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#26372E]/20 via-transparent to-transparent" />
              </div>

              {/* Floating Spatial Card */}
              <motion.div
                animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative sm:absolute sm:-bottom-6 sm:-left-8 mt-4 sm:mt-0 max-w-xs rounded-2xl border border-[#26372E]/10 bg-[#F7F6F1]/95 backdrop-blur-md p-5 shadow-[0_20px_45px_-15px_rgba(38,55,46,0.18)]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-medium text-[#26372E] leading-snug">
                      Your care, your journey
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#747B73]">
                      Thoughtfully designed around individual needs.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
