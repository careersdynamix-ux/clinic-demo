import { useState } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PageMeta } from '../components/PageMeta';
import { SectionHeading } from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { Reveal } from '../components/Reveal';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Consultation' | 'Botanicals';
  image: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'lounge',
    title: 'Sunlit Reception Lounge',
    category: 'Architecture',
    image: '/images/hero-clinic.jpg',
    alt: 'Sunlit dermatology reception lounge with travertine stone and linen seating'
  },
  {
    id: 'archway',
    title: 'Travertine Corridor & Olive Planter',
    category: 'Architecture',
    image: '/images/clinic-architecture.jpg',
    alt: 'Architectural clinic corridor with travertine archways and olive tree'
  },
  {
    id: 'suite',
    title: 'Private Consultation Suite',
    category: 'Consultation',
    image: '/images/intro-consultation.jpg',
    alt: 'Modern oak consultation desk and frosted glass partition'
  },
  {
    id: 'clinical-still',
    title: 'Clinical Formulation Vessels',
    category: 'Botanicals',
    image: '/images/treatment-clinical.jpg',
    alt: 'Frosted glass dropper bottles and sage leaves on travertine stone'
  },
  {
    id: 'scalp-ritual',
    title: 'Hair & Scalp Wellness Setup',
    category: 'Botanicals',
    image: '/images/treatment-hair.jpg',
    alt: 'Amber glass botanical serum bottles and wooden comb on stone'
  }
];

export function GalleryPage() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <>
      <PageMeta
        title="Gallery"
        description="Explore the calm architectural spaces and editorial wellness imagery of the Aurelle Dermatology & Wellness demonstration."
      />

      <section className="bg-[#F7F6F1] pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="CLINIC ATMOSPHERE"
              title="Spaces shaped by light and calm."
              italicWord="light"
              description="Original AI-generated architectural and botanical imagery illustrating the visual tone of the Aurelle demonstration."
            />
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2">
            {(['All', 'Architecture', 'Consultation', 'Botanicals'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors ${
                  filter === cat
                    ? 'bg-[#26372E] text-[#F7F6F1]'
                    : 'border border-[#26372E]/15 bg-white text-[#27312C] hover:bg-[#EDEFE8]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() => setActiveImage(item)}
                  className="group relative block w-full overflow-hidden rounded-2xl bg-[#EDEFE8] text-left aspect-[4/3.5]"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#26372E]/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                  <div className="absolute bottom-5 left-5 right-5 text-[#F7F6F1]">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#E6DED1]">
                      {item.category}
                    </span>
                    <p className="mt-1 font-serif text-2xl font-normal">{item.title}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#26372E]/80 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full overflow-hidden rounded-3xl bg-[#F7F6F1] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F1]/90 text-[#26372E] hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activeImage.image}
                alt={activeImage.alt}
                className="max-h-[75vh] w-full object-cover"
              />
              <div className="p-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#71816C]">
                  {activeImage.category}
                </p>
                <p className="mt-1 font-serif text-2xl text-[#26372E]">{activeImage.title}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTASection />
    </>
  );
}
