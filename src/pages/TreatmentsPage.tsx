import { useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { TreatmentCard } from '../components/TreatmentCard';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { TREATMENTS } from '../data/treatments';

const CATEGORIES = [
  'All',
  'Medical Skin Care',
  'Targeted Skin Support',
  'Tone & Clarity',
  'Trichology & Scalp Wellness',
  'Restorative Wellness',
  'Refined Aesthetics',
  'Preventive & Educational',
  'Holistic Care'
];

export function TreatmentsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((t) => t.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="Treatments"
        description="Explore all eight areas of dermatology, skin care, and hair wellness in the Aurelle demonstration website."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="AREAS OF CARE"
              title="Thoughtful consultations across skin and hair."
              italicWord="skin and hair"
              description="Browse our eight demonstration care categories. Select any area to view a structured overview of what a consultation may involve."
            />
          </Reveal>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.06em] transition-all duration-200 ${
                    active
                      ? 'bg-[#26372E] text-[#F7F6F1]'
                      : 'border border-[#26372E]/15 bg-white text-[#27312C] hover:bg-[#EDEFE8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((treatment, idx) => (
              <Reveal key={treatment.slug} delay={idx * 0.04} className="flex">
                <div className="w-full flex">
                  <TreatmentCard treatment={treatment} variant="standard" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
