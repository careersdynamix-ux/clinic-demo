import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Treatment } from '../data/treatments';

interface TreatmentCardProps {
  treatment: Treatment;
  variant?: 'asymmetric' | 'standard';
}

export function TreatmentCard({ treatment, variant = 'standard' }: TreatmentCardProps) {
  const isLarge = variant === 'asymmetric' && treatment.featuredSpan === 'large';
  const isWide = variant === 'asymmetric' && treatment.featuredSpan === 'wide';

  return (
    <Link
      to={`/treatments/${treatment.slug}`}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#26372E]/8 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(38,55,46,0.14)] ${
        isLarge ? 'md:col-span-2 md:row-span-2' : isWide ? 'md:col-span-2' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#EDEFE8] ${
          isLarge ? 'h-72 md:h-[380px]' : isWide ? 'h-60 md:h-64' : 'h-56'
        }`}
      >
        <img
          src={treatment.image}
          alt={treatment.imageAlt}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            treatment.imagePosition ?? 'object-center'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#26372E]/25 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
        <span className="absolute top-4 left-4 rounded-full bg-[#F7F6F1]/92 backdrop-blur-xs px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#26372E]">
          {treatment.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#26372E] transition-colors group-hover:text-[#71816C]">
            {treatment.title}
          </h3>
          <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#747B73]">
            {treatment.shortDescription}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#E6DED1]/80 pt-4">
          <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#26372E]">
            Explore Treatment
          </span>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#26372E]/15 text-[#26372E] transition-all duration-300 group-hover:border-[#26372E] group-hover:bg-[#26372E] group-hover:text-[#F7F6F1]">
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
