import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';
import { TreatmentCard } from '../components/TreatmentCard';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { TREATMENTS } from '../data/treatments';

export function TreatmentDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const treatment = TREATMENTS.find((t) => t.slug === slug);

  if (!treatment) {
    return <Navigate to="/treatments" replace />;
  }

  const related = TREATMENTS.filter((t) => t.slug !== treatment.slug).slice(0, 3);

  return (
    <>
      <PageMeta
        title={treatment.title}
        description={treatment.heroSubtitle}
      />

      {/* Editorial Hero */}
      <section className="bg-[#F7F6F1] pt-10 pb-16 sm:pt-14 sm:pb-24 border-b border-[#26372E]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/treatments"
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#71816C] hover:text-[#26372E] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Treatments
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#EDEFE8] px-3.5 py-1 text-[11px] font-medium tracking-[0.18em] uppercase text-[#71816C]">
                {treatment.category}
              </span>
              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.1] text-[#26372E]">
                {treatment.title}
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#747B73]">
                {treatment.heroSubtitle}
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
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-[#EDEFE8] aspect-[4/3] shadow-[0_24px_60px_-20px_rgba(38,55,46,0.2)]">
                <img
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  className={`h-full w-full object-cover ${treatment.imagePosition ?? 'object-center'}`}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Overview & Common Reasons */}
      <section className="bg-[#EDEFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7 space-y-5">
              <SectionHeading eyebrow="OVERVIEW" title="Understanding this care area." italicWord="Understanding" />
              {treatment.overview.map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-[#747B73]">
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-3xl border border-[#26372E]/10 bg-[#F7F6F1] p-7 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-[#26372E]">
                  Common Reasons People Seek Consultation
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {treatment.reasonsToConsult.map((reason) => (
                    <li key={reason} className="flex items-start gap-3 text-sm leading-relaxed text-[#27312C]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#71816C] mt-0.5" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* What a Consultation May Involve + General Information */}
      <section className="bg-[#F7F6F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="CONSULTATION FLOW"
              title="What a consultation may involve."
              italicWord="consultation"
              className="mb-12"
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {treatment.consultationSteps.map((step, idx) => (
              <Reveal key={step.title} delay={idx * 0.08}>
                <div className="h-full rounded-2xl border border-[#26372E]/8 bg-white p-7">
                  <span className="font-serif text-3xl text-[#C7AE87]">0{idx + 1}</span>
                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#26372E]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#747B73]">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* General Treatment Information */}
          <Reveal delay={0.15} className="mt-12">
            <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[#26372E]/10 bg-[#EDEFE8] p-7 sm:p-10 md:grid-cols-3">
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#71816C] mb-2">
                  General Approach
                </p>
                <p className="text-sm leading-relaxed text-[#27312C]">
                  {treatment.generalInfo.approach}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#71816C] mb-2 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> Duration Note
                </p>
                <p className="text-sm leading-relaxed text-[#27312C]">
                  {treatment.generalInfo.durationNote}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#71816C] mb-2 flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" /> Visit Preparation
                </p>
                <p className="text-sm leading-relaxed text-[#27312C]">
                  {treatment.generalInfo.preparationNote}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Treatment FAQs */}
      <section className="bg-[#EDEFE8] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="QUESTIONS"
              title="Frequently asked questions."
              italicWord="asked"
              align="center"
              className="mb-10"
            />
          </Reveal>
          <FAQAccordion items={treatment.faqs} />
        </div>
      </section>

      {/* Related Treatments */}
      <section className="bg-[#F7F6F1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="CONTINUE EXPLORING"
              title="Related areas of care."
              italicWord="Related"
              className="mb-10"
            />
          </Reveal>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {related.map((item) => (
              <TreatmentCard key={item.slug} treatment={item} variant="standard" />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
