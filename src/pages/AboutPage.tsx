import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { SpecialistCard } from '../components/SpecialistCard';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { SPECIALISTS } from '../data/specialists';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about the philosophy and design architecture behind Aurelle Dermatology & Wellness, a portfolio demonstration by Dynamix Networks."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#26372E]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="ABOUT THE CLINIC CONCEPT"
              title="A calm standard for modern dermatology."
              italicWord="calm"
              description="Aurelle Dermatology & Wellness is a fictional demonstration clinic designed by Dynamix Networks to showcase how healthcare brands can communicate with warmth, transparency, and architectural poise."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-3xl bg-[#EDEFE8] aspect-[16/10] shadow-[0_24px_60px_-20px_rgba(38,55,46,0.18)]">
                <img
                  src="/images/hero-clinic.jpg"
                  alt="Aurelle concept clinic reception lounge in natural morning light"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5 space-y-5 text-base leading-relaxed text-[#747B73]">
              <h2 className="font-serif text-3xl text-[#26372E]">
                Designed around informed, unhurried care.
              </h2>
              <p>
                Patients seeking dermatological or hair care often encounter websites filled with
                overwhelming jargon or exaggerated promises. Aurelle demonstrates an alternative:
                measured language, clear service categorization, and a serene visual rhythm.
              </p>
              <p>
                Please note that Aurelle Dermatology &amp; Wellness, its specialists, and its
                contact details are entirely fictional and exist solely as a web design &amp;
                engineering portfolio showcase by <strong className="text-[#26372E]">Dynamix Networks</strong>.
              </p>
              <div className="pt-2">
                <Link
                  to="/treatments"
                  className="inline-flex items-center gap-2 rounded-full bg-[#26372E] px-6 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#F7F6F1] transition-colors hover:bg-[#71816C]"
                >
                  Explore Care Areas
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-[#EDEFE8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="DESIGN & CARE PILLARS"
              title="Three principles guiding the experience."
              italicWord="principles"
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Patient-Centric Clarity',
                body: 'Every treatment overview is written in accessible, neutral language—explaining what a consultation involves without making diagnostic claims.'
              },
              {
                num: '02',
                title: 'Architectural Calm',
                body: 'Generous whitespace, natural light imagery, and warm sage and travertine tones create an unhurried digital atmosphere.'
              },
              {
                num: '03',
                title: 'Frictionless Enquiries',
                body: 'Responsive navigation, clear specialist introductions, and an intuitive demo enquiry flow work seamlessly across desktop and mobile.'
              }
            ].map((item, idx) => (
              <Reveal key={item.num} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#26372E]/8 bg-[#F7F6F1] p-8">
                  <span className="font-serif text-3xl text-[#C7AE87]">{item.num}</span>
                  <h3 className="mt-4 font-serif text-2xl text-[#26372E]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#747B73]">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Preview */}
      <section className="bg-[#F7F6F1] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="FICTIONAL TEAM"
              title="Demonstration specialist profiles."
              italicWord="specialist"
              className="mb-12"
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {SPECIALISTS.map((s) => (
              <SpecialistCard key={s.id} specialist={s} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
