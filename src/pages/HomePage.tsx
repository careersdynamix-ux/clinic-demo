import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  MessageSquareHeart,
  Compass,
  ShieldCheck,
  Sparkles,
  Quote
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import { TreatmentCard } from '../components/TreatmentCard';
import { SpecialistCard } from '../components/SpecialistCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { TREATMENTS } from '../data/treatments';
import { SPECIALISTS } from '../data/specialists';
import { HOMEPAGE_FAQS } from '../data/faqs';

const VALUE_PROPS = [
  {
    icon: Compass,
    title: 'Personalized consultations',
    description:
      'Every conversation begins with listening—taking time to understand your skin, hair, and everyday routine before suggesting options.'
  },
  {
    icon: MessageSquareHeart,
    title: 'Clear communication',
    description:
      'Plain-language explanations without rushed jargon, helping you weigh each option calmly and realistically.'
  },
  {
    icon: ShieldCheck,
    title: 'Thoughtful treatment planning',
    description:
      'Measured, step-by-step care pathways designed around your comfort, pace, and practical daily habits.'
  },
  {
    icon: Sparkles,
    title: 'A comfortable patient experience',
    description:
      'Sunlit, serene architectural spaces intended to make every visit feel calm, unhurried, and welcoming.'
  }
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Get in touch',
    description: 'Reach out via our enquiry form or reception desk to choose a convenient time.'
  },
  {
    step: '02',
    title: 'Initial consultation',
    description: 'Meet in a calm, private room to discuss your skin or hair history and goals.'
  },
  {
    step: '03',
    title: 'Discuss your care options',
    description: 'Review practical routines and clinic pathways with transparent expectations.'
  },
  {
    step: '04',
    title: 'Follow-up and guidance',
    description: 'Stay supported with gentle check-ins as your skin adapts over time.'
  }
];

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Home"
        description="Aurelle Dermatology & Wellness — Thoughtful Care. Naturally Confident. A fictional clinic demonstration website by Dynamix Networks."
      />

      {/* Section 3: Hero */}
      <HeroSection />

      {/* Section 4: Introduction */}
      <section className="bg-[#EDEFE8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative overflow-hidden rounded-3xl bg-[#E6DED1] shadow-[0_24px_60px_-20px_rgba(38,55,46,0.18)] aspect-[4/3.6]">
                <img
                  src="/images/intro-consultation.jpg"
                  alt="Calm dermatology consultation room with natural oak desk and morning light"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-103"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 order-1 lg:order-2">
              <SectionHeading
                eyebrow="A MORE THOUGHTFUL APPROACH"
                title="Healthcare that puts people at the centre."
                italicWord="people"
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#747B73]">
                <p>
                  At Aurelle Dermatology &amp; Wellness, care is imagined around unhurried dialogue
                  rather than one-size-fits-all checklists. Every consultation prioritizes listening
                  first—understanding how your skin and hair feel in daily life.
                </p>
                <p>
                  Designed by Dynamix Networks as a portfolio demonstration, this experience shows
                  how modern clinics can communicate with clarity, warmth, and scientific restraint,
                  empowering patients to make informed decisions at their own pace.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#26372E] border-b border-[#26372E]/30 pb-1.5 transition-colors hover:border-[#71816C] hover:text-[#71816C]"
                >
                  Read Our Philosophy
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 5: Treatments (Asymmetric Editorial Grid) */}
      <section className="bg-[#F7F6F1] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <Reveal>
              <SectionHeading
                eyebrow="AREAS OF CARE"
                title="Explore our areas of care."
                italicWord="areas"
                description="Eight structured consultation pathways covering clinical skin health, hair & scalp wellness, and restorative care."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/treatments"
                className="inline-flex items-center gap-2 rounded-full border border-[#26372E]/20 px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#26372E] transition-colors hover:bg-[#EDEFE8]"
              >
                View All Treatments
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:auto-rows-fr">
            {TREATMENTS.map((treatment, index) => (
              <Reveal
                key={treatment.slug}
                delay={Math.min(index * 0.05, 0.25)}
                className={
                  treatment.featuredSpan === 'large'
                    ? 'md:col-span-2 md:row-span-2 flex'
                    : treatment.featuredSpan === 'wide'
                    ? 'md:col-span-2 flex'
                    : 'flex'
                }
              >
                <div className="w-full flex">
                  <TreatmentCard treatment={treatment} variant="asymmetric" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Why Choose Us */}
      <section className="bg-[#EDEFE8] py-20 sm:py-28 border-y border-[#26372E]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="THE AURELLE STANDARD"
              title="Care built around understanding you."
              italicWord="understanding"
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_PROPS.map((prop, idx) => {
              const Icon = prop.icon;
              return (
                <Reveal key={prop.title} delay={idx * 0.08}>
                  <div className="h-full rounded-2xl border border-[#26372E]/8 bg-[#F7F6F1] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(38,55,46,0.12)]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDEFE8] text-[#71816C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-serif text-2xl font-medium text-[#26372E]">
                      {prop.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#747B73]">{prop.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Patient Journey */}
      <section className="bg-[#F7F6F1] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="PATIENT JOURNEY"
              title="Your visit, thoughtfully considered."
              italicWord="thoughtfully"
            />
          </Reveal>

          {/* Horizontal on desktop, vertical timeline on mobile */}
          <div className="mt-14 relative">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-6 left-0 right-0 h-[1px] bg-[#C7AE87]/50"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6 relative">
              {JOURNEY_STEPS.map((item, idx) => (
                <Reveal key={item.step} delay={idx * 0.08} className="relative pl-10 lg:pl-0">
                  {/* Mobile vertical line */}
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-3 top-2 bottom-0 w-[1px] bg-[#C7AE87]/45"
                  />
                  <div className="absolute left-0 top-0 lg:relative lg:mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C7AE87] bg-[#F7F6F1] font-serif text-lg font-medium text-[#26372E]">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-[#26372E]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#747B73]">{item.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Specialists */}
      <section className="bg-[#EDEFE8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <SectionHeading
                eyebrow="DEMONSTRATION PROFILES"
                title="Meet the people behind your care."
                italicWord="people"
                description="Fictional specialist profiles created for demonstration purposes only—no real medical credentials or affiliations are implied."
              />
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/specialists"
                className="inline-flex items-center gap-2 rounded-full border border-[#26372E]/20 bg-[#F7F6F1] px-5 py-2.5 text-xs font-medium tracking-[0.1em] uppercase text-[#26372E] transition-colors hover:bg-white"
              >
                All Specialists
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {SPECIALISTS.map((specialist, idx) => (
              <Reveal key={specialist.id} delay={idx * 0.1}>
                <SpecialistCard specialist={specialist} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: Featured Experience (Overlapping Image Collage) */}
      <section className="bg-[#F7F6F1] py-20 sm:py-28 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <div className="relative mx-auto max-w-lg lg:max-w-none pb-12 sm:pb-16">
                <div className="overflow-hidden rounded-3xl bg-[#EDEFE8] aspect-[4/4.3] w-[84%] shadow-[0_24px_60px_-20px_rgba(38,55,46,0.2)]">
                  <img
                    src="/images/clinic-architecture.jpg"
                    alt="Warm travertine clinic archway with soft sage walls and olive tree"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute right-0 bottom-0 w-[56%] overflow-hidden rounded-2xl border-4 border-[#F7F6F1] bg-[#E6DED1] aspect-[4/3.5] shadow-[0_24px_50px_-15px_rgba(38,55,46,0.25)]">
                  <img
                    src="/images/treatment-clinical.jpg"
                    alt="Frosted skincare vessels and sage on natural travertine"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionHeading
                eyebrow="THE CONSULTATION ENVIRONMENT"
                title="Calm spaces designed for unhurried clarity."
                italicWord="clarity"
              />
              <p className="mt-5 text-base leading-relaxed text-[#747B73]">
                Modern dermatological care feels different when the environment itself lowers your
                shoulders. From soft natural daylight and warm travertine textures to private
                consultation suites, every detail in this concept clinic supports calm, respectful
                conversations.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/book-appointment"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#26372E] pl-6 pr-2.5 py-2.5 text-sm font-medium text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
                >
                  <span>Book a Consultation</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F6F1] text-[#26372E] transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2 rounded-full border border-[#26372E]/20 px-6 py-3 text-sm font-medium text-[#26372E] transition-colors hover:bg-[#EDEFE8]"
                >
                  View Clinic Gallery
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 10: Testimonial Design Demonstration */}
      <section className="bg-[#EDEFE8] py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl border border-[#26372E]/10 bg-[#F7F6F1] p-8 sm:p-12 lg:p-14 text-center relative">
              <span className="inline-block rounded-full bg-[#EDEFE8] px-3.5 py-1 text-[10px] font-medium tracking-[0.2em] uppercase text-[#71816C]">
                Sample Layout · Demonstration Content Only
              </span>
              <Quote className="mx-auto mt-6 h-8 w-8 text-[#C7AE87]" />
              <blockquote className="mx-auto mt-5 max-w-2xl font-serif text-2xl sm:text-3xl italic leading-relaxed text-[#26372E]">
                “This sample testimonial block illustrates how patient feedback can be presented in a
                calm, editorial layout—without fabricating real patient reviews or clinical ratings.”
              </blockquote>
              <p className="mt-6 text-xs font-medium tracking-[0.16em] uppercase text-[#747B73]">
                Sample Placeholder — Illustrative Demo Copy
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 11: FAQ */}
      <section className="bg-[#F7F6F1] py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="COMMON QUESTIONS"
              title="Helpful answers before your visit."
              italicWord="before"
              align="center"
              className="mb-12"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FAQAccordion items={HOMEPAGE_FAQS} />
          </Reveal>
        </div>
      </section>

      {/* Section 12: Final CTA */}
      <CTASection />
    </>
  );
}
