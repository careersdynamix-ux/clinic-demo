import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { SpecialistCard } from '../components/SpecialistCard';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { SPECIALISTS } from '../data/specialists';

export function SpecialistsPage() {
  return (
    <>
      <PageMeta
        title="Our Specialists"
        description="Fictional demonstration profiles of Dr. Aanya Mehra and Dr. Rohan Kapoor at Aurelle Dermatology & Wellness."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="FICTIONAL DEMONSTRATION PROFILES"
              title="Meet the people behind your care."
              italicWord="people"
              description="These profiles are fictional demonstrations created by Dynamix Networks to illustrate how medical specialists can be introduced with warmth and clarity. No real qualifications, registrations, or affiliations are claimed."
            />
          </Reveal>

          <div className="mt-14 space-y-8">
            {SPECIALISTS.map((specialist, idx) => (
              <Reveal key={specialist.id} delay={idx * 0.1}>
                <SpecialistCard specialist={specialist} detailed />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
