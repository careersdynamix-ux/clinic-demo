import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';
import { RESOURCES, type ResourceArticle } from '../data/resources';

export function ResourcesPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResourceArticle['category']>('All');
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);

  const visible =
    selectedCategory === 'All'
      ? RESOURCES
      : RESOURCES.filter((r) => r.category === selectedCategory);

  return (
    <>
      <PageMeta
        title="Patient Resources"
        description="Educational sample articles on skin barrier care, scalp habits, and consultation preparation at Aurelle Dermatology & Wellness."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="PATIENT RESOURCES & JOURNAL"
              title="Informational guides for thoughtful care."
              italicWord="thoughtful"
              description="General educational articles demonstrating how a clinic blog can share calm, non-diagnostic guidance with patients."
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {(['All', 'Consultation Guide', 'Skin Barrier', 'Hair & Scalp', 'Daily Wellness'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#26372E] text-[#F7F6F1]'
                      : 'border border-[#26372E]/15 bg-white text-[#27312C] hover:bg-[#EDEFE8]'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visible.map((article, idx) => (
              <Reveal key={article.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#26372E]/8 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(38,55,46,0.14)]">
                  <div className="h-60 overflow-hidden bg-[#EDEFE8]">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#71816C]">
                        <span>{article.category}</span>
                        <span>·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-normal text-[#26372E]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#747B73]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E6DED1]">
                      <button
                        type="button"
                        onClick={() => setActiveArticle(article)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#26372E] hover:text-[#71816C]"
                      >
                        Read Guide
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveArticle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#26372E]/60 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F7F6F1] p-7 sm:p-10 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#26372E]/15 text-[#26372E] hover:bg-[#EDEFE8]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#71816C]">
                {activeArticle.category} · {activeArticle.dateLabel}
              </span>
              <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-[#26372E]">
                {activeArticle.title}
              </h3>

              <div className="mt-6 overflow-hidden rounded-2xl bg-[#EDEFE8] h-56">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#27312C]">
                {activeArticle.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection />
    </>
  );
}
